import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  FileText,
  Clock,
  Award,
  Sparkles,
  ChevronRight,
  Rocket,
} from "lucide-react";
import { psuPyqPapers } from "@/data/psuPyq";
import { pyqSections, type PyqPaper, type PyqQuestion, type PyqSection } from "@/data/coalIndiaPyq";

const sectionColors: Record<PyqSection, string> = {
  "General Awareness": "from-cyan-500 to-blue-500",
  Reasoning: "from-violet-500 to-purple-500",
  "Quantitative Aptitude": "from-emerald-500 to-teal-500",
  English: "from-sky-500 to-indigo-500",
  "Technical - CS": "from-fuchsia-500 to-pink-500",
};

const PyqCard = ({ q, idx }: { q: PyqQuestion; idx: number }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition-colors p-5"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Q{idx + 1}</span>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${sectionColors[q.section]}`}>
          {q.section}
        </span>
      </div>
      <h3 className="text-[15px] sm:text-base font-semibold text-white leading-relaxed mb-4">{q.q}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          const isPicked = i === picked;
          const showState = picked !== null || reveal;
          let cls = "border-white/10 bg-white/[0.03] text-white/85 hover:bg-white/[0.08]";
          if (showState && isCorrect) cls = "border-emerald-400/50 bg-emerald-500/15 text-emerald-100";
          else if (showState && isPicked && !isCorrect) cls = "border-rose-400/50 bg-rose-500/15 text-rose-100";
          return (
            <button
              key={i}
              onClick={() => setPicked(i)}
              disabled={picked !== null}
              className={`text-left px-3 py-2.5 rounded-xl border text-sm transition-colors ${cls} disabled:cursor-default`}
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-cyan-400/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25"
        >
          {reveal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {reveal ? "Hide solution" : "Show solution"}
        </button>
        {picked !== null && (
          <button onClick={() => { setPicked(null); setReveal(false); }} className="text-xs text-white/50 hover:text-white/80">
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
            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/5 p-4">
              <div className="text-[10px] uppercase tracking-widest font-bold text-cyan-300 mb-1">Answer</div>
              <div className="text-emerald-200 text-sm font-semibold mb-2">
                {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-cyan-300 mb-1">Explanation</div>
              <p className="text-white/85 text-sm leading-relaxed">{q.solution}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const PsuPyq = () => {
  const [activePaperId, setActivePaperId] = useState<string>(psuPyqPapers[0].id);
  const [activeSection, setActiveSection] = useState<PyqSection | "All">("All");
  const paper = psuPyqPapers.find((p) => p.id === activePaperId) as PyqPaper;
  const filtered = activeSection === "All" ? paper.questions : paper.questions.filter((q) => q.section === activeSection);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-cyan-400/30 p-5 sm:p-6"
        style={{
          background:
            "linear-gradient(135deg, rgba(6,182,212,0.20), rgba(139,92,246,0.12) 60%, rgba(236,72,153,0.10))",
        }}
      >
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: "radial-gradient(40% 60% at 10% 20%, rgba(6,182,212,.4), transparent 70%)" }}
        />
        <div className="relative flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/30 border border-cyan-300/40 text-cyan-100 text-[10px] font-bold uppercase tracking-widest">
            <Rocket className="w-3 h-3" /> PSU · Inside Section
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-300/40 text-fuchsia-100 text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3" /> 2 Full Papers
          </span>
        </div>
        <h2 className="relative text-2xl sm:text-3xl font-black text-white">
          PSU Previous Year Papers (CS / IT)
        </h2>
        <p className="relative text-white/70 text-sm mt-1.5 max-w-2xl">
          Two full PSU papers — <b className="text-cyan-200">BHEL Engineer Trainee (IT)</b> and{" "}
          <b className="text-cyan-200">ISRO Scientist 'SC' (Computer Science)</b> — categorised by section with hidden,
          click-to-reveal solutions. Use these alongside the MCQ bank and Coal India PYQs.
        </p>
      </motion.div>

      {/* Paper picker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {psuPyqPapers.map((p) => {
          const active = p.id === activePaperId;
          return (
            <button
              key={p.id}
              onClick={() => { setActivePaperId(p.id); setActiveSection("All"); }}
              className={`text-left rounded-2xl border p-4 transition-colors ${
                active
                  ? "border-cyan-400/60 bg-cyan-500/15"
                  : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-cyan-300" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-cyan-200">PYQ {p.year}</span>
                <ChevronRight className={`w-4 h-4 ml-auto transition-transform ${active ? "text-cyan-300 rotate-90" : "text-white/40"}`} />
              </div>
              <h3 className="text-white font-bold text-base">{p.title}</h3>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{p.durationMin} min</span>
                <span className="inline-flex items-center gap-1"><Award className="w-3 h-3" />{p.totalMarks} marks</span>
                <span>· {p.questions.length} Qs</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Highlights */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="text-[10px] uppercase tracking-widest font-bold text-cyan-300 mb-2">Paper Highlights</div>
        <ul className="text-white/80 text-sm space-y-1.5">
          {paper.highlights.map((h) => (
            <li key={h} className="flex gap-2"><span className="text-cyan-400">▸</span>{h}</li>
          ))}
        </ul>
      </div>

      {/* Section filter */}
      <div className="flex flex-wrap gap-2">
        {(["All", ...pyqSections] as const).map((s) => {
          const count = s === "All" ? paper.questions.length : paper.questions.filter((q) => q.section === s).length;
          const active = activeSection === s;
          return (
            <button
              key={s}
              onClick={() => setActiveSection(s as any)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                active
                  ? "border-cyan-400/60 bg-cyan-500/25 text-white"
                  : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {s} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((q, i) => (
          <PyqCard key={q.id} q={q} idx={i} />
        ))}
      </div>
    </div>
  );
};
