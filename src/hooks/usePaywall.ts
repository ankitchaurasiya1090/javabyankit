import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export type UnlockStatus = "none" | "pending" | "approved" | "rejected";

export type UnlockRow = {
  id: string;
  user_id: string;
  email: string | null;
  utr: string;
  amount: number;
  status: UnlockStatus;
  note: string | null;
  created_at: string;
  updated_at: string;
};

export const usePaywall = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState<UnlockStatus>("none");
  const [history, setHistory] = useState<UnlockRow[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setStatus("none");
      setHistory([]);
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    setLoading(true);

    const [{ data: rows }, { data: roles }] = await Promise.all([
      supabase
        .from("pro_unlocks")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase.from("user_roles").select("role").eq("user_id", user.id),
    ]);

    const list = (rows ?? []) as UnlockRow[];
    setHistory(list);

    // approved wins; otherwise latest status
    const approved = list.find((r) => r.status === "approved");
    setStatus(approved ? "approved" : ((list[0]?.status as UnlockStatus) ?? "none"));
    setIsAdmin(!!roles?.some((r: any) => r.role === "admin"));
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // ONLY approved unlocks grant access now.
  const unlocked = status === "approved";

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

  return { status, unlocked, loading, history, isAdmin, submitUtr, refresh };
};
