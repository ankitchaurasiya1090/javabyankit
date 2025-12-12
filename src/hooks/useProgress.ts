import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface ProgressItem {
  topic_id: string;
  section_id: string;
  completed: boolean;
}

export const useProgress = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProgress = useCallback(async () => {
    if (!user) {
      setProgress([]);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("topic_progress")
        .select("topic_id, section_id, completed")
        .eq("user_id", user.id);

      if (error) throw error;
      setProgress(data || []);
    } catch (error) {
      console.error("Error fetching progress:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const toggleSectionComplete = async (topicId: string, sectionId: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to track your progress.",
        variant: "destructive",
      });
      return;
    }

    const existingProgress = progress.find(
      (p) => p.topic_id === topicId && p.section_id === sectionId
    );

    try {
      if (existingProgress) {
        // Update existing progress
        const newCompleted = !existingProgress.completed;
        const { error } = await supabase
          .from("topic_progress")
          .update({
            completed: newCompleted,
            completed_at: newCompleted ? new Date().toISOString() : null,
          })
          .eq("user_id", user.id)
          .eq("topic_id", topicId)
          .eq("section_id", sectionId);

        if (error) throw error;

        setProgress((prev) =>
          prev.map((p) =>
            p.topic_id === topicId && p.section_id === sectionId
              ? { ...p, completed: newCompleted }
              : p
          )
        );
      } else {
        // Insert new progress
        const { error } = await supabase.from("topic_progress").insert({
          user_id: user.id,
          topic_id: topicId,
          section_id: sectionId,
          completed: true,
          completed_at: new Date().toISOString(),
        });

        if (error) throw error;

        setProgress((prev) => [
          ...prev,
          { topic_id: topicId, section_id: sectionId, completed: true },
        ]);
      }

      toast({
        title: existingProgress?.completed ? "Section unmarked" : "Section completed!",
        description: existingProgress?.completed
          ? "You can mark it complete again anytime."
          : "Great job! Keep up the progress.",
      });
    } catch (error) {
      console.error("Error updating progress:", error);
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    }
  };

  const isSectionComplete = (topicId: string, sectionId: string) => {
    return progress.some(
      (p) => p.topic_id === topicId && p.section_id === sectionId && p.completed
    );
  };

  const getTopicProgress = (topicId: string, totalSections: number) => {
    const completedSections = progress.filter(
      (p) => p.topic_id === topicId && p.completed
    ).length;
    return {
      completed: completedSections,
      total: totalSections,
      percentage: totalSections > 0 ? (completedSections / totalSections) * 100 : 0,
    };
  };

  return {
    progress,
    loading,
    toggleSectionComplete,
    isSectionComplete,
    getTopicProgress,
    refetch: fetchProgress,
  };
};
