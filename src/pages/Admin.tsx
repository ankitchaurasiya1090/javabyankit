import { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { usePaywall, type UnlockRow } from "@/hooks/usePaywall";
import { Header } from "@/components/Header";
import { CheckCircle2, XCircle, Clock, ShieldCheck, Loader2, RefreshCw, Search, Copy, Check } from "lucide-react";
import { toast } from "sonner";

const statusBadge: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  approved: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  rejected: "border-rose-400/40 bg-rose-500/15 text-rose-200",
};

type Filter = "all" | "pending" | "approved" | "rejected";

const ADMIN_EMAIL = "ankitchaurasiya109@gmail.com";

const Admin = () => {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: paywallLoading } = usePaywall();
  const [rows, setRows] = useState<UnlockRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("pending");
  const [q, setQ] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("pro_unlocks")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setRows((data ?? []) as UnlockRow[]);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    setBusyId(id);
    const row = rows.find((r) => r.id === id);
    const { error } = await supabase
      .from("pro_unlocks")
      .update({ status })
      .eq("id", id);
    if (error) {
      setBusyId(null);
      return toast.error(error.message);
    }
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    // Best-effort email notification
    if (row?.email) {
      try {
        await supabase.functions.invoke("send-transactional-email", {
          body: {
            templateName: status === "approved" ? "unlock-approved" : "unlock-rejected",
            recipientEmail: row.email,
            idempotencyKey: `unlock-${status}-${row.id}`,
            templateData: { utr: row.utr, amount: row.amount },
          },
        });
      } catch (_) { /* swallow — admin already updated status */ }
    }
    setBusyId(null);
    toast.success(`Marked ${status}${row?.email ? " · email sent" : ""}`);
  };

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (q.trim()) {
        const needle = q.toLowerCase();
        if (!r.utr.toLowerCase().includes(needle) && !(r.email ?? "").toLowerCase().includes(needle)) return false;
      }
      return true;
    });
  }, [rows, filter, q]);

  const counts = useMemo(
    () => ({
      all: rows.length,
      pending: rows.filter((r) => r.status === "pending").length,
      approved: rows.filter((r) => r.status === "approved").length,
      rejected: rows.filter((r) => r.status === "rejected").length,
      revenue: rows.filter((r) => r.status === "approved").reduce((s, r) => s + (r.amount ?? 0), 0),
    }),
    [rows],
  );

  if (authLoading || paywallLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/60" style={{ background: "#030014" }}>
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
      </div>
    );
  }
  if (!user) return <Navigate to="/auth?as=admin" replace />;
  const emailOk = user.email?.toLowerCase() === ADMIN_EMAIL;
  if (!isAdmin || !emailOk) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6" style={{ background: "#030014" }}>
        <ShieldCheck className="w-12 h-12 text-rose-300 mb-4" />
        <h1 className="text-2xl font-bold text-white">Admins only</h1>
        <p className="text-white/60 mt-2 max-w-md">
          Your account doesn't have admin access. Ask the owner to grant you the <code className="text-amber-300">admin</code> role.
        </p>
        <Link to="/" className="mt-6 text-cyan-300 underline text-sm">← Back to home</Link>
      </div>
    );
  }

  const copyUtr = async (id: string, utr: string) => {
    await navigator.clipboard.writeText(utr);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <div className="min-h-screen" style={{ background: "#030014" }}>
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="text-[11px] uppercase tracking-widest font-bold text-fuchsia-300 mb-2">Admin Console</div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Payment approvals</h1>
          <p className="text-white/60 mt-2 text-sm">Review UPI transaction IDs submitted by users and approve or reject access to Pro content.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {[
            { label: "Total", value: counts.all, color: "text-white" },
            { label: "Pending", value: counts.pending, color: "text-amber-300" },
            { label: "Approved", value: counts.approved, color: "text-emerald-300" },
            { label: "Rejected", value: counts.rejected, color: "text-rose-300" },
            { label: "Revenue", value: `₹${counts.revenue}`, color: "text-cyan-300" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{s.label}</div>
              <div className={`text-2xl font-black mt-1 ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex gap-1.5 p-1 rounded-xl border border-white/10 bg-white/5">
            {(["pending", "approved", "rejected", "all"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  filter === f ? "bg-fuchsia-500/30 text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {f} {f !== "all" && <span className="opacity-60">({counts[f]})</span>}
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by UTR or email…"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-fuchsia-400/60"
            />
          </div>
          <button
            onClick={load}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm text-white/80"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-white/50 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Loading submissions…
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-white/50">No submissions match.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.04] text-white/50 text-[11px] uppercase tracking-widest">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold">User</th>
                    <th className="text-left px-4 py-3 font-semibold">UTR</th>
                    <th className="text-left px-4 py-3 font-semibold">Amount</th>
                    <th className="text-left px-4 py-3 font-semibold">Submitted</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                    <th className="text-right px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                      <td className="px-4 py-3">
                        <div className="text-white text-sm">{r.email ?? <span className="text-white/40">—</span>}</div>
                        <div className="text-[10px] text-white/40 font-mono mt-0.5 truncate max-w-[180px]">{r.user_id}</div>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => copyUtr(r.id, r.utr)} className="inline-flex items-center gap-1.5 font-mono text-xs text-white/80 hover:text-cyan-300">
                          {r.utr}
                          {copiedId === r.id ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3 opacity-60" />}
                        </button>
                      </td>
                      <td className="px-4 py-3 font-mono text-white/80">₹{r.amount}</td>
                      <td className="px-4 py-3 text-xs text-white/60">{new Date(r.created_at).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${statusBadge[r.status]}`}>
                          {r.status === "approved" ? <CheckCircle2 className="w-3 h-3" /> : r.status === "rejected" ? <XCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 justify-end">
                          <button
                            disabled={busyId === r.id || r.status === "approved"}
                            onClick={() => updateStatus(r.id, "approved")}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                          >
                            {busyId === r.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />} Approve
                          </button>
                          <button
                            disabled={busyId === r.id || r.status === "rejected"}
                            onClick={() => updateStatus(r.id, "rejected")}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold border border-rose-400/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                          >
                            <XCircle className="w-3 h-3" /> Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
