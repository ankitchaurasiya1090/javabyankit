import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Server, Sparkles, BookOpen, Target, Lightbulb, GitBranch, Lock } from "lucide-react";
import { systemDesignConcepts, type SDConcept } from "@/data/systemDesignConcepts";
import { usePaywall } from "@/hooks/usePaywall";

const FREE_PREVIEW = 2;

const catColor: Record<SDConcept["category"], string> = {
  Fundamentals: "from-sky-400 to-indigo-400",
  Databases: "from-amber-400 to-orange-400",
  Caching: "from-emerald-400 to-teal-400",
  Networking: "from-cyan-400 to-blue-400",
  Scalability: "from-fuchsia-400 to-pink-400",
  Messaging: "from-violet-400 to-purple-400",
  Reliability: "from-rose-400 to-red-400",
  Security: "from-yellow-400 to-amber-400",
};

const ConceptCard = ({ c, i }: { c: SDConcept; i: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (i % 6) * 0.05 }}
      className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl hover:border-indigo-400/40 transition-colors"
    >
      <button onClick={() => setOpen(!open)} className="w-full text-left p-5">
        <div className="flex items-start gap-3">
          <div className="text-3xl">{c.emoji}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">#{String(i + 1).padStart(2, "0")}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full text-white font-semibold bg-gradient-to-r ${catColor[c.category]}`}>{c.category}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-1">{c.name}</h3>
            <p className="text-xs sm:text-sm text-white/60 mt-1">{c.tagline}</p>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} className="mt-1">
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/10"
          >
            <div className="p-5 space-y-4">
              <section>
                <div className="flex items-center gap-2 mb-1.5"><BookOpen className="w-4 h-4 text-indigo-300" /><h4 className="text-sm font-bold text-white">Theory</h4></div>
                <p className="text-sm text-white/75 leading-relaxed">{c.theory}</p>
              </section>
              <section>
                <div className="flex items-center gap-2 mb-1.5"><Target className="w-4 h-4 text-emerald-300" /><h4 className="text-sm font-bold text-white">When to use</h4></div>
                <ul className="grid sm:grid-cols-2 gap-1.5">
                  {c.whenToUse.map((w) => (
                    <li key={w} className="text-xs text-white/70 flex gap-2 p-2 rounded-lg bg-white/5 border border-white/10"><Sparkles className="w-3 h-3 mt-0.5 text-emerald-300 shrink-0" />{w}</li>
                  ))}
                </ul>
              </section>
              <section>
                <div className="flex items-center gap-2 mb-1.5"><Lightbulb className="w-4 h-4 text-amber-300" /><h4 className="text-sm font-bold text-white">Real-world example</h4></div>
                <p className="text-xs text-white/70 p-3 rounded-lg bg-amber-500/[0.06] border border-amber-400/20 font-mono">{c.example}</p>
              </section>
              <section>
                <div className="flex items-center gap-2 mb-1.5"><GitBranch className="w-4 h-4 text-rose-300" /><h4 className="text-sm font-bold text-white">Trade-offs</h4></div>
                <ul className="space-y-1.5">
                  {c.tradeoffs.map((t) => (
                    <li key={t} className="text-xs text-white/70 flex gap-2"><span className="text-rose-300">▸</span>{t}</li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CATEGORIES = ["All", "Fundamentals", "Databases", "Caching", "Networking", "Scalability", "Messaging", "Reliability", "Security"] as const;

export const SystemDesignConcepts = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const { unlocked } = usePaywall();
  const list = useMemo(
    () => (filter === "All" ? systemDesignConcepts : systemDesignConcepts.filter((c) => c.category === filter)),
    [filter],
  );
  return (
    <section id="system-design" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-200 text-xs font-semibold uppercase tracking-widest mb-5">
            <Server className="w-3.5 h-3.5" /> System Design Vault
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
            <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">30 Concepts</span> every engineer must know
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            From IP packets to consensus — the building blocks of every distributed system, explained with theory, real-world examples, and trade-offs.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                filter === c
                  ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-100"
                  : "border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-white/20"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {list.map((c, i) => {
            if (i < FREE_PREVIEW || unlocked) return <ConceptCard key={c.id} c={c} i={i} />;
            return (
              <div key={c.id} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-center gap-3">
                <div className="text-3xl opacity-40">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-indigo-300/60 font-bold">#{String(i + 1).padStart(2, "0")} · {c.category}</div>
                  <h3 className="text-base font-bold text-white/70 mt-0.5 truncate">{c.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5 truncate">{c.tagline}</p>
                </div>
                <a href="#unlock-sd" className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-indigo-500 to-emerald-500 text-white">
                  <Lock className="w-3 h-3" /> ₹49
                </a>
              </div>
            );
          })}
        </div>
        {!unlocked && list.length > FREE_PREVIEW && (
          <div id="unlock-sd" className="mt-6 text-center text-sm text-white/60">
            <Lock className="inline w-3.5 h-3.5 mr-1" /> {list.length - FREE_PREVIEW} more concepts locked — pay ₹49 below to unlock.
          </div>
        )}
      </div>
    </section>
  );
};

export default SystemDesignConcepts;
