import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, Sparkles, Target, BookOpen, Code2, Clock, Database, Check, SkipForward, Circle, RotateCcw, Lock } from "lucide-react";
import { leetcodePatterns, type LCPattern } from "@/data/leetcodePatterns";
import { useLeetcodeProgress, type LCStatus } from "@/hooks/useLeetcodeProgress";
import { usePaywall } from "@/hooks/usePaywall";

const FREE_PREVIEW = 2;

const diffColor: Record<string, string> = {
  Easy: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
  Medium: "text-amber-300 bg-amber-500/15 border-amber-400/30",
  Hard: "text-rose-300 bg-rose-500/15 border-rose-400/30",
};

const StatusPicker = ({
  status,
  onChange,
}: {
  status: LCStatus;
  onChange: (s: LCStatus) => void;
}) => {
  const btn = (s: LCStatus, label: string, Icon: typeof Check, active: string) => (
    <button
      key={s}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onChange(status === s ? "not_started" : s);
      }}
      title={label}
      className={`flex items-center gap-1 px-2 py-1 rounded-md border text-[10px] font-semibold transition-all ${
        status === s
          ? active
          : "border-white/10 bg-white/5 text-white/50 hover:text-white hover:border-white/20"
      }`}
    >
      <Icon className="w-3 h-3" /> {label}
    </button>
  );
  return (
    <div className="flex items-center gap-1 shrink-0">
      {btn("solved", "Solved", Check, "border-emerald-400/50 bg-emerald-500/20 text-emerald-200")}
      {btn("skipped", "Skip", SkipForward, "border-amber-400/50 bg-amber-500/20 text-amber-200")}
    </div>
  );
};

const PatternCard = ({ p, index }: { p: LCPattern; index: number }) => {
  const [open, setOpen] = useState(false);
  const { getStatus, setStatus, counts } = useLeetcodeProgress();
  const ids = p.problems.map((q) => q.url);
  const c = counts(ids);
  const pct = c.total ? Math.round((c.solved / c.total) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="relative rounded-2xl overflow-hidden backdrop-blur-xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] hover:border-fuchsia-400/40 transition-colors"
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(800px circle at 0% 0%, rgba(168,85,247,0.18), transparent 40%), radial-gradient(600px circle at 100% 100%, rgba(56,189,248,0.15), transparent 40%)" }}
      />
      <button onClick={() => setOpen(!open)} className="relative w-full text-left p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="text-3xl select-none">{p.emoji}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-widest text-fuchsia-300/80 font-bold">Pattern {String(index + 1).padStart(2, "0")}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">{p.problems.length} problems</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">{c.solved} solved</span>
              {c.skipped > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">{c.skipped} skipped</span>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1">{p.name}</h3>
            <p className="text-sm text-white/60 mt-1">{p.tagline}</p>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} className="shrink-0 mt-1">
            <ChevronDown className="w-5 h-5 text-white/60" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="relative overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-6 space-y-5 border-t border-white/10 pt-5">
              {/* Theory */}
              <section>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-fuchsia-300" />
                  <h4 className="text-sm font-bold text-white">Theory</h4>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">{p.theory}</p>
              </section>

              {/* When to use */}
              <section>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-cyan-300" />
                  <h4 className="text-sm font-bold text-white">When to use</h4>
                </div>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {p.whenToUse.map((w) => (
                    <li key={w} className="text-xs text-white/70 flex items-start gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300 mt-0.5 shrink-0" /> {w}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Template + complexity */}
              <section className="grid lg:grid-cols-[1fr_auto] gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-4 h-4 text-emerald-300" />
                    <h4 className="text-sm font-bold text-white">Template (Java)</h4>
                  </div>
                  <pre className="text-xs leading-relaxed text-emerald-200/90 bg-black/50 border border-white/10 rounded-xl p-4 overflow-x-auto"><code>{p.template}</code></pre>
                </div>
                <div className="flex lg:flex-col gap-2 lg:min-w-[160px]">
                  <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/50"><Clock className="w-3 h-3" /> Time</div>
                    <div className="text-sm font-mono text-white mt-1">{p.complexity.time}</div>
                  </div>
                  <div className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/50"><Database className="w-3 h-3" /> Space</div>
                    <div className="text-sm font-mono text-white mt-1">{p.complexity.space}</div>
                  </div>
                </div>
              </section>

              {/* Problems */}
              <section>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <h4 className="text-sm font-bold text-white">Practice problems</h4>
                </div>
                <div className="grid gap-2">
                  {p.problems.map((q, i) => {
                    const s = getStatus(q.url);
                    const ringCls =
                      s === "solved"
                        ? "border-emerald-400/40 bg-emerald-500/[0.08]"
                        : s === "skipped"
                        ? "border-amber-400/40 bg-amber-500/[0.06] opacity-80"
                        : "border-white/10 bg-white/[0.04] hover:border-fuchsia-400/40 hover:bg-white/[0.07]";
                    return (
                      <div
                        key={q.url}
                        className={`group flex items-start gap-3 p-3 rounded-xl border transition-all ${ringCls}`}
                      >
                        <span className="text-[10px] font-mono text-white/40 mt-0.5 w-5">{String(i + 1).padStart(2, "0")}</span>
                        <a
                          href={q.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-0"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-sm font-semibold truncate ${s === "solved" ? "text-emerald-100" : "text-white group-hover:text-fuchsia-200"}`}>{q.name}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${diffColor[q.difficulty]}`}>{q.difficulty}</span>
                            {s === "solved" && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 inline-flex items-center gap-1"><Check className="w-3 h-3" />Solved</span>}
                            {s === "skipped" && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 inline-flex items-center gap-1"><SkipForward className="w-3 h-3" />Skipped</span>}
                          </div>
                          <p className="text-xs text-white/60 mt-1 leading-relaxed">{q.approach}</p>
                        </a>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <StatusPicker status={s} onChange={(ns) => setStatus(q.url, ns)} />
                          <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-fuchsia-300">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const LeetCodePatterns = () => {
  const allIds = leetcodePatterns.flatMap((p) => p.problems.map((q) => q.url));
  const { counts, reset } = useLeetcodeProgress();
  const { unlocked } = usePaywall();
  const total = counts(allIds);
  const overallPct = total.total ? Math.round((total.solved / total.total) * 100) : 0;
  return (
    <section id="leetcode-patterns" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background flair */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200 text-xs font-semibold uppercase tracking-widest mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Crack LeetCode Blueprint
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
            <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
              15 Patterns
            </span>{" "}
            to Master
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            Stop solving problems in isolation. These recurring patterns cover{" "}
            <span className="text-white font-semibold">90%+ of LeetCode</span>. Read the theory, internalize
            the template, then crush the curated problems for each pattern.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-xs text-white/50">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">{leetcodePatterns.length} patterns</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              {leetcodePatterns.reduce((s, p) => s + p.problems.length, 0)} problems
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Java templates</span>
          </div>
        </motion.div>

        {/* Overall progress strip */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs text-white/60 mb-2">
              <span className="font-semibold text-white">Your progress</span>
              <span>
                <span className="text-emerald-300 font-mono">{total.solved}</span>
                <span className="text-white/40"> solved · </span>
                <span className="text-amber-300 font-mono">{total.skipped}</span>
                <span className="text-white/40"> skipped · </span>
                <span className="text-white font-mono">{total.total}</span>
                <span className="text-white/40"> total · </span>
                <span className="text-cyan-300 font-mono">{overallPct}%</span>
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-400 transition-all" style={{ width: `${overallPct}%` }} />
            </div>
            <p className="text-[11px] text-white/40 mt-2">Saved locally on this device. Mark each problem as Solved or Skip — your progress persists across visits.</p>
          </div>
          <button
            onClick={() => {
              if (confirm("Reset all LeetCode progress on this device?")) reset();
            }}
            className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/80"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid gap-4 sm:gap-5">
          {leetcodePatterns.map((p, i) => {
            if (i < FREE_PREVIEW || unlocked) return <PatternCard key={p.id} p={p} index={i} />;
            return (
              <div key={p.id} className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] p-6 flex items-center gap-4">
                <div className="text-3xl opacity-40">{p.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-fuchsia-300/60 font-bold">Pattern {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="text-lg font-bold text-white/70 mt-0.5 truncate">{p.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5 truncate">{p.tagline}</p>
                </div>
                <a
                  href="#unlock"
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white"
                >
                  <Lock className="w-3.5 h-3.5" /> Unlock ₹49
                </a>
              </div>
            );
          })}
        </div>

        {!unlocked && (
          <div id="unlock" className="mt-6 text-center text-sm text-white/60">
            <Lock className="inline w-3.5 h-3.5 mr-1" /> {leetcodePatterns.length - FREE_PREVIEW} more patterns locked — pay ₹49 below to unlock everything.
          </div>
        )}
      </div>
    </section>
  );
};

export default LeetCodePatterns;
