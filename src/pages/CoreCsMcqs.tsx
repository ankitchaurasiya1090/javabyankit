import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { coreCsMcqs, subjects, mcqStats, type Mcq, type Subject } from "@/data/coreCsMcqs";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Shuffle,
  BookOpenCheck,
  Calculator,
  Brain,
  Trophy,
} from "lucide-react";
import { CoalIndiaPyq } from "@/components/CoalIndiaPyq";
import { PsuPyq } from "@/components/PsuPyq";

type Difficulty = "All" | Mcq["difficulty"];
type TypeFilter = "All" | Mcq["type"];

const subjectColors: Record<Subject, string> = {
  "Operating Systems": "from-blue-500 to-indigo-500",
  DBMS: "from-orange-500 to-amber-500",
  "Computer Networks": "from-emerald-500 to-teal-500",
  "Theory of Computation": "from-purple-500 to-fuchsia-500",
  "Computer Organization": "from-rose-500 to-pink-500",
  "Compiler Design": "from-cyan-500 to-sky-500",
  "Digital Logic": "from-yellow-500 to-orange-500",
  Algorithms: "from-violet-500 to-purple-500",
  "Discrete Math": "from-lime-500 to-green-500",
  "Aptitude & General": "from-pink-500 to-rose-500",
};

const difficultyColor: Record<string, string> = {
  Easy: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  Medium: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  Hard: "border-rose-400/40 bg-rose-500/15 text-rose-200",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const McqCard = ({ q, idx }: { q: Mcq; idx: number }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition-colors p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Q{idx + 1}</span>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${difficultyColor[q.difficulty]}`}>
          {q.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border border-white/10 bg-white/5 text-white/70">
          {q.type === "Numerical" ? <Calculator className="w-3 h-3" /> : <Brain className="w-3 h-3" />}
          {q.type}
        </span>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${subjectColors[q.subject]}`}>
          {q.subject}
        </span>
      </div>

      <h3 className="text-[15px] sm:text-base font-semibold text-white leading-relaxed mb-4">{q.q}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          const isPicked = i === picked;
          const showState = picked !== null || reveal;
          const base = "text-left px-3 py-2.5 rounded-xl border text-sm transition-colors";
          let cls = "border-white/10 bg-white/[0.03] text-white/85 hover:bg-white/[0.08]";
          if (showState && isCorrect) cls = "border-emerald-400/50 bg-emerald-500/15 text-emerald-100";
          else if (showState && isPicked && !isCorrect) cls = "border-rose-400/50 bg-rose-500/15 text-rose-100";
          return (
            <button
              key={i}
              onClick={() => setPicked(i)}
              disabled={picked !== null}
              className={`${base} ${cls} disabled:cursor-default`}
            >
              <span className="font-mono text-[11px] text-white/40 mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
              {showState && isCorrect && <CheckCircle2 className="inline w-4 h-4 ml-2 -mt-1 text-emerald-300" />}
              {showState && isPicked && !isCorrect && <XCircle className="inline w-4 h-4 ml-2 -mt-1 text-rose-300" />}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setReveal((r) => !r)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-200 hover:bg-fuchsia-500/25"
        >
          {reveal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {reveal ? "Hide solution" : "Show solution"}
        </button>
        {picked !== null && (
          <button
            onClick={() => {
              setPicked(null);
              setReveal(false);
            }}
            className="text-xs text-white/50 hover:text-white/80"
          >
            Reset
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {reveal && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-3 overflow-hidden"
          >
            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 to-violet-500/5 p-4">
              <div className="text-[10px] uppercase tracking-widest font-bold text-fuchsia-300 mb-1">Answer</div>
              <div className="text-emerald-200 text-sm font-semibold mb-2">
                {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-fuchsia-300 mb-1">Explanation</div>
              <p className="text-white/85 text-sm leading-relaxed">{q.solution}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CoreCsMcqsPage = () => {
  const [subject, setSubject] = useState<Subject | "All">("All");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");
  const [query, setQuery] = useState("");
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [limit, setLimit] = useState(40);
  const [view, setView] = useState<"bank" | "pyq" | "psu">("bank");

  const filtered = useMemo(() => {
    let list = coreCsMcqs.filter((q) => {
      if (subject !== "All" && q.subject !== subject) return false;
      if (difficulty !== "All" && q.difficulty !== difficulty) return false;
      if (typeFilter !== "All" && q.type !== typeFilter) return false;
      if (query.trim()) {
        const needle = query.toLowerCase();
        if (!q.q.toLowerCase().includes(needle) && !q.options.some((o) => o.toLowerCase().includes(needle))) return false;
      }
      return true;
    });
    if (shuffleSeed > 0) list = shuffle(list);
    return list;
  }, [subject, difficulty, typeFilter, query, shuffleSeed]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="min-h-screen" style={{ background: "#030014" }}>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 60% at 20% 20%, rgba(217,70,239,.25), transparent 60%), radial-gradient(60% 60% at 80% 30%, rgba(139,92,246,.22), transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200 text-[11px] font-bold uppercase tracking-widest mb-3">
              <Trophy className="w-3.5 h-3.5" /> GATE · PSU Practice
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              1200+ Core CS MCQs
              <span className="block bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                Concepts · Numericals · Solutions
              </span>
            </h1>
            <p className="text-white/60 mt-3 max-w-2xl text-sm sm:text-base">
              Mixed bank covering OS, DBMS, CN, TOC, COA, Compilers, Digital Logic, Algorithms, Discrete Math, and Aptitude — the high-yield topics asked across GATE & PSU systems papers. Tap an option to check yourself, then reveal the worked solution.
            </p>
            <p className="text-amber-200/80 text-xs sm:text-sm mt-2">
              Targeting a specific PSU? Use the <span className="font-bold text-amber-200">Coal India PYQ</span> tab for CIL MT (Systems), or the <span className="font-bold text-cyan-200">PSU PYQ</span> tab for BHEL ET (IT) and ISRO Scientist 'SC' (CS) papers.
            </p>
          </motion.div>

          {/* Tab switcher */}
          <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setView("bank")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                view === "bank" ? "bg-fuchsia-500/30 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              MCQ Bank
            </button>
            <button
              onClick={() => setView("pyq")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                view === "pyq" ? "bg-amber-500/30 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Coal India PYQ
            </button>
            <button
              onClick={() => setView("psu")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                view === "psu" ? "bg-cyan-500/30 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              PSU PYQ (BHEL · ISRO)
            </button>
          </div>

          {/* Stats */}
          {view === "bank" && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
            {[
              { label: "Total MCQs", value: mcqStats.total, icon: BookOpenCheck },
              { label: "Subjects", value: subjects.length, icon: Brain },
              { label: "Numericals", value: coreCsMcqs.filter((q) => q.type === "Numerical").length, icon: Calculator },
              { label: "Hard", value: coreCsMcqs.filter((q) => q.difficulty === "Hard").length, icon: Trophy },
              { label: "After filters", value: filtered.length, icon: Eye },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <s.icon className="w-4 h-4 text-fuchsia-300 mb-1" />
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{s.label}</div>
                <div className="text-2xl font-black text-white mt-0.5">{s.value}</div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Filters */}
      {view === "bank" && (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 space-y-4">
          {/* Subject chips */}
          <div className="flex flex-wrap gap-2">
            {(["All", ...subjects] as const).map((s) => {
              const count = s === "All" ? mcqStats.total : mcqStats.bySubject[s] ?? 0;
              const active = subject === s;
              return (
                <button
                  key={s}
                  onClick={() => {
                    setSubject(s as any);
                    setLimit(40);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "border-fuchsia-400/60 bg-fuchsia-500/25 text-white"
                      : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {s} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Difficulty / Type / Search */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex gap-1 p-1 rounded-xl border border-white/10 bg-white/5">
              {(["All", "Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    difficulty === d ? "bg-fuchsia-500/30 text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="flex gap-1 p-1 rounded-xl border border-white/10 bg-white/5">
              {(["All", "Concept", "Numerical"] as TypeFilter[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    typeFilter === t ? "bg-fuchsia-500/30 text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions or options…"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-fuchsia-400/60"
              />
            </div>
            <button
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/80"
            >
              <Shuffle className="w-3.5 h-3.5" /> Shuffle
            </button>
          </div>
        </div>
      </section>
      )}

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {view === "pyq" ? (
          <CoalIndiaPyq />
        ) : view === "psu" ? (
          <PsuPyq />
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center text-white/50">
            No questions match the current filters.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {visible.map((q, i) => (
                <McqCard key={q.id} q={q} idx={i} />
              ))}
            </div>
            {filtered.length > visible.length && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setLimit((l) => l + 40)}
                  className="px-5 py-2.5 rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/15 hover:bg-fuchsia-500/25 text-fuchsia-100 text-sm font-bold"
                >
                  Load 40 more · {filtered.length - visible.length} remaining
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default CoreCsMcqsPage;
