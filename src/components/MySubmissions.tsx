import { usePaywall } from "@/hooks/usePaywall";
import { Clock, CheckCircle2, XCircle, History } from "lucide-react";

const badge: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  approved: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  rejected: "border-rose-400/40 bg-rose-500/15 text-rose-200",
};
const Icon = ({ s }: { s: string }) =>
  s === "approved" ? <CheckCircle2 className="w-3 h-3" /> : s === "rejected" ? <XCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />;

export const MySubmissions = () => {
  const { history } = usePaywall();
  if (!history.length) return null;
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60 font-bold mb-3">
        <History className="w-3.5 h-3.5" /> Your submission history
      </div>
      <div className="space-y-2">
        {history.map((h) => (
          <div key={h.id} className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-white/10 bg-black/30 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-white/80 truncate">{h.utr}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/50">₹{h.amount}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-white/40">{new Date(h.created_at).toLocaleDateString()}</span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold ${badge[h.status]}`}>
                <Icon s={h.status} /> {h.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
