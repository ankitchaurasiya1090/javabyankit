import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, BookOpenText } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface TopicCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  color: string;
  onLearnClick: () => void;
  sections: number;
  progress?: { completed: number; total: number; percentage: number };
}

export const TopicCard = ({ 
  icon: Icon, 
  title, 
  description, 
  difficulty, 
  color, 
  onLearnClick, 
  sections,
  progress 
}: TopicCardProps) => {
  const difficultyColors = {
    Beginner: "bg-green-500/10 text-green-600 border-green-500/20",
    Intermediate: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Advanced: "bg-red-500/10 text-red-600 border-red-500/20",
  };

  return (
    <Card className="group relative overflow-hidden border-border bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1">
      <div className={`absolute top-0 left-0 w-1 h-full ${color} transition-all duration-300 group-hover:w-2`}></div>
      
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
            <Icon className="h-6 w-6" style={{ color: `hsl(${color.match(/\d+/)?.[0]} 100% 50%)` }} />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>

        {progress && progress.total > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium text-foreground">
                {progress.completed}/{progress.total} sections
              </span>
            </div>
            <Progress value={progress.percentage} className="h-2" />
          </div>
        )}

        <div className="space-y-2 pt-2">
          <div className="flex items-center gap-2 text-sm font-medium text-card-foreground">
            <CheckCircle2 className="h-4 w-4 text-secondary" />
            What You'll Learn
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <BookOpenText className="h-4 w-4" />
              <span>{sections} sections</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" />
              <span>Practice problems</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Complete tutorials, code examples, and hands-on practice - all in one place
          </p>
        </div>

        <Button 
          className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
          onClick={onLearnClick}
        >
          {progress && progress.percentage > 0 ? "Continue Learning" : "Start Learning"}
        </Button>
      </div>
    </Card>
  );
};
