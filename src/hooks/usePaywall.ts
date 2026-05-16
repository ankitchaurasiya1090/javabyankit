import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export type UnlockStatus = "none" | "pending" | "approved" | "rejected";

export const usePaywall = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState<UnlockStatus>("none");
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setStatus("none");
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from("pro_unlocks")
      .select("status")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    setStatus(((data?.status as UnlockStatus) ?? "none") as UnlockStatus);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Honor system: pending + approved both unlock content; only rejected stays locked.
  const unlocked = status === "approved" || status === "pending";

  const submitUtr = async (utr: string) => {
    if (!user) throw new Error("Please sign in first");
    const clean = utr.trim().replace(/\s+/g, "");
    if (!/^[A-Za-z0-9]{6,30}$/.test(clean)) {
      throw new Error("Enter a valid UPI transaction ID (UTR)");
    }
    const { error } = await supabase.from("pro_unlocks").insert({
      user_id: user.id,
      email: user.email,
      utr: clean,
      amount: 49,
      status: "pending",
    });
    if (error) {
      if (error.code === "23505") throw new Error("This UTR was already submitted.");
      throw new Error(error.message);
    }
    await refresh();
  };

  return { status, unlocked, loading, submitUtr, refresh };
};
