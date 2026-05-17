import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Lock, ShieldCheck, Loader2, Sparkles, Copy, Check, IndianRupee, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { usePaywall } from "@/hooks/usePaywall";
import { MySubmissions } from "@/components/MySubmissions";

// 🔧 Update these to your real UPI handle & display name
const UPI_ID = "ankitchaurasiya109@oksbi";
const PAYEE_NAME = "Ankit Chaurasiya";
const AMOUNT = 49;

const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
  PAYEE_NAME,
)}&am=${AMOUNT}&cu=INR&tn=${encodeURIComponent("JavaByAnkit Pro Unlock")}`;
const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=10&data=${encodeURIComponent(
  upiLink,
)}`;

export const PaywallGate = ({
  children,
  title = "Pro content",
  blurb = "Unlock all 19 LeetCode patterns, the 30 System Design concepts, and the AI Assistant for a one-time ₹49. Admin verifies your UTR within a few hours.",
  hideChildren = false,
}: {
  children?: ReactNode;
  title?: string;
  blurb?: string;
  hideChildren?: boolean;
}) => {
  const { user } = useAuth();
  const { unlocked, status, loading, submitUtr } = usePaywall();
  const [utr, setUtr] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-white/60">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Checking your access…
      </div>
    );
  }

  if (unlocked) return <>{children}</>;
  if (hideChildren && false) return null; // children intentionally not rendered when gating preview sections

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      await submitUtr(utr);
      setUtr("");
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="relative py-20 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/3 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/3 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative max-w-3xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-2xl overflow-hidden"
      >
        <div className="p-7 sm:p-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-fuchsia-300 font-bold mb-3">
            <Lock className="w-4 h-4" /> {title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            One‑time{" "}
            <span className="inline-flex items-center bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              <IndianRupee className="w-7 h-7 text-emerald-300" />49
            </span>{" "}
            to unlock everything
          </h2>
          <p className="text-white/65 mt-3 max-w-xl">{blurb}</p>

          {!user ? (
            <div className="mt-6 p-4 rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-100 text-sm">
              Please{" "}
              <Link to="/auth" className="underline font-semibold">
                sign in
              </Link>{" "}
              first so we can attach the unlock to your account.
            </div>
          ) : status === "rejected" ? (
            <div className="mt-6 p-4 rounded-xl border border-rose-400/30 bg-rose-500/10 text-rose-100 text-sm">
              Your previous submission was marked invalid by the admin. Please pay again and submit a fresh UTR.
            </div>
          ) : status === "pending" ? (
            <div className="mt-6 p-4 rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-100 text-sm flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Your payment is <b>pending admin review</b>. You'll get access as soon as it's approved (usually within a few hours).</span>
            </div>
          ) : null}

          <div className="mt-7 grid md:grid-cols-[280px_1fr] gap-7 items-start">
            {/* QR */}
            <div className="rounded-2xl border border-white/10 bg-white p-3 mx-auto">
              <img src={qrUrl} alt="Google Pay UPI QR" className="w-[260px] h-[260px] block" />
              <div className="text-center text-[11px] text-black/70 font-semibold mt-1 mb-1">
                Scan with any UPI app
              </div>
            </div>

            {/* Steps */}
            <div className="space-y-4">
              <ol className="space-y-3 text-sm text-white/80">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <span>
                    Scan the QR (or tap{" "}
                    <a href={upiLink} className="text-cyan-300 underline">
                      Pay ₹49 via UPI
                    </a>{" "}
                    on mobile) and pay <b>₹49</b> to:
                    <button
                      onClick={copy}
                      className="ml-2 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-xs hover:bg-white/10"
                    >
                      {UPI_ID}
                      {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <span>
                    Copy the 12‑digit <b>UPI Transaction ID (UTR)</b> from your payment app receipt.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <span>Paste it below — access unlocks instantly.</span>
                </li>
              </ol>

              <form onSubmit={submit} className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-bold">
                  UPI Transaction ID
                </label>
                <div className="flex gap-2">
                  <input
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    placeholder="e.g. 412345678901"
                    disabled={!user || busy}
                    className="flex-1 px-3 py-2.5 rounded-lg bg-black/40 border border-white/15 text-white placeholder:text-white/30 focus:border-fuchsia-400/60 focus:outline-none font-mono text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!user || busy || !utr.trim()}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white font-bold text-sm disabled:opacity-40 inline-flex items-center gap-2"
                  >
                    {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}{" "}
                    Unlock
                  </button>
                </div>
                {err && <div className="text-xs text-rose-300">{err}</div>}
                <div className="text-[11px] text-white/40 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> Admin verifies every UTR manually. Approved within a few hours.
                </div>
              </form>
            </div>
          </div>

          {user && <MySubmissions />}
        </div>
      </motion.div>
    </section>
  );
};

export default PaywallGate;
