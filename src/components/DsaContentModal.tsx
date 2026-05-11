import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2, Code, BookOpen, Circle, Sparkles, Search,
  Zap, Target, Layers, Binary, Hash, GitBranch, Cpu, Trophy, Rocket, Brain,
} from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

// Map keywords in section titles -> icon + accent color
const accentFor = (title: string): { icon: typeof Zap; from: string; to: string; label: string } => {
  const t = title.toLowerCase();
  if (t.includes("two pointer")) return { icon: Target, from: "#06b6d4", to: "#3b82f6", label: "Two Pointer" };
  if (t.includes("sliding window")) return { icon: Layers, from: "#8b5cf6", to: "#ec4899", label: "Sliding Window" };
  if (t.includes("prefix sum")) return { icon: GitBranch, from: "#10b981", to: "#06b6d4", label: "Prefix Sum" };
  if (t.includes("kadane")) return { icon: Rocket, from: "#f59e0b", to: "#ef4444", label: "Kadane" };
  if (t.includes("dutch")) return { icon: Trophy, from: "#ef4444", to: "#f59e0b", label: "DNF Sort" };
  if (t.includes("merge interval")) return { icon: GitBranch, from: "#3b82f6", to: "#8b5cf6", label: "Intervals" };
  if (t.includes("cyclic")) return { icon: Cpu, from: "#06b6d4", to: "#10b981", label: "Cyclic Sort" };
  if (t.includes("binary search")) return { icon: Binary, from: "#8b5cf6", to: "#3b82f6", label: "Binary Search" };
  if (t.includes("monotonic")) return { icon: Layers, from: "#ec4899", to: "#f43f5e", label: "Monotonic" };
  if (t.includes("hash")) return { icon: Hash, from: "#10b981", to: "#84cc16", label: "Hashing" };
  if (t.includes("cheat")) return { icon: Trophy, from: "#f59e0b", to: "#ec4899", label: "Cheatsheet" };
  if (t.includes("introduction") || t.includes("master")) return { icon: Brain, from: "#8b5cf6", to: "#06b6d4", label: "Intro" };
  if (t.includes("tree")) return { icon: GitBranch, from: "#10b981", to: "#06b6d4", label: "Trees" };
  if (t.includes("graph")) return { icon: GitBranch, from: "#3b82f6", to: "#8b5cf6", label: "Graphs" };
  if (t.includes("dynamic") || t.includes("dp")) return { icon: Brain, from: "#ec4899", to: "#8b5cf6", label: "DP" };
  if (t.includes("sort")) return { icon: Layers, from: "#06b6d4", to: "#10b981", label: "Sorting" };
  return { icon: Zap, from: "#8b5cf6", to: "#3b82f6", label: "Concept" };
};

const sectionV = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: Math.min(i, 8) * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const DsaContentModal = ({ open, onOpenChange, title, content, topicId }: Props) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return content.sections.map((s, i) => ({ s, i }));
    const q = query.toLowerCase();
    return content.sections
      .map((s, i) => ({ s, i }))
      .filter(({ s }) =>
        s.title.toLowerCase().includes(q) ||
        s.content.toLowerCase().includes(q) ||
        (s.keyPoints || []).some((k) => k.toLowerCase().includes(q))
      );
  }, [content.sections, query]);

  const completedCount = content.sections.reduce(
    (acc, _, i) => acc + (isSectionComplete(topicId, `section-${i}`) ? 1 : 0),
    0
  );
  const progressPct = Math.round((completedCount / content.sections.length) * 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-6xl max-h-[92vh] overflow-hidden p-0 border-0"
        style={{
          background: "linear-gradient(135deg, #0a0a2e 0%, #030014 50%, #0f172a 100%)",
        }}
      >
        {/* Glow orbs */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)", filter: "blur(80px)" }} />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, #06b6d4, transparent 70%)", filter: "blur(80px)" }} />

        <div className="relative px-8 pt-8 pb-4">
          <DialogHeader>
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", boxShadow: "0 10px 40px -10px rgba(139,92,246,0.6)" }}
                >
                  <Brain className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <DialogTitle className="text-3xl font-bold tracking-tight"
                    style={{ background: "linear-gradient(90deg,#ffffff,#a5b4fc,#67e8f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {title}
                  </DialogTitle>
                  <p className="text-sm text-white/60 mt-1">{content.overview}</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[200px]">
                  <div className="flex items-center justify-between text-xs text-white/60 mb-1.5">
                    <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Your progress</span>
                    <span className="font-mono">{completedCount}/{content.sections.length} • {progressPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg,#8b5cf6,#06b6d4,#10b981)" }}
                    />
                  </div>
                </div>
                <Badge className="bg-white/5 border border-white/10 text-white/80 hover:bg-white/10">
                  {content.sections.length} sections
                </Badge>
                {content.practiceProblems?.length ? (
                  <Badge className="bg-white/5 border border-white/10 text-white/80 hover:bg-white/10">
                    {content.practiceProblems.length} problems
                  </Badge>
                ) : null}
              </div>
            </motion.div>
          </DialogHeader>
        </div>

        <Tabs defaultValue="learn" className="w-full px-8 pb-6">
          <TabsList className="bg-white/5 border border-white/10 p-1 rounded-xl">
            <TabsTrigger value="learn" className="gap-2 data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 rounded-lg">
              <BookOpen className="h-4 w-4" /> Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2 data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 rounded-lg">
              <Code className="h-4 w-4" /> Practice
            </TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="mt-4">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search patterns, keywords, concepts…"
                className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-violet-500/50"
              />
            </div>

            <ScrollArea className="h-[58vh] pr-3">
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {filtered.map(({ s: section, i: index }) => {
                    const sectionId = `section-${index}`;
                    const isComplete = isSectionComplete(topicId, sectionId);
                    const a = accentFor(section.title);
                    const Icon = a.icon;
                    const isActive = activeIdx === index;

                    return (
                      <motion.div
                        key={index}
                        layout
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, scale: 0.96 }}
                        variants={sectionV}
                        whileHover={{ y: -3 }}
                        className="relative group"
                      >
                        {/* Animated gradient border */}
                        <div
                          className="absolute -inset-px rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                          style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
                        />
                        <div className="relative rounded-2xl bg-[#0b0b1f]/90 backdrop-blur-xl p-6 border border-white/5">
                          <div className="flex items-start gap-4">
                            {/* Status toggle */}
                            <motion.button
                              onClick={() => toggleSectionComplete(topicId, sectionId)}
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              className="mt-1 flex-shrink-0 focus:outline-none rounded-full"
                              title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                            >
                              <AnimatePresence mode="wait">
                                {isComplete ? (
                                  <motion.div key="c" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 320 }}>
                                    <CheckCircle2 className="h-6 w-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                                  </motion.div>
                                ) : (
                                  <motion.div key="i" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                    <Circle className="h-6 w-6 text-white/30 hover:text-white/70 transition-colors" />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.button>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap mb-3">
                                <motion.div
                                  whileHover={{ rotate: 12, scale: 1.1 }}
                                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                  style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})`, boxShadow: `0 8px 24px -8px ${a.from}` }}
                                >
                                  <Icon className="w-[18px] h-[18px] text-white" />
                                </motion.div>
                                <h3 className={`text-xl font-bold ${isComplete ? "text-emerald-300" : "text-white"}`}>
                                  {section.title}
                                </h3>
                                <Badge variant="outline" className="border-white/10 text-white/60 text-[10px] uppercase tracking-wider font-mono">
                                  {a.label}
                                </Badge>
                              </div>

                              <p className="text-white/70 mb-4 leading-relaxed text-[15px]">
                                {section.content}
                              </p>

                              {section.keyPoints && section.keyPoints.length > 0 && (
                                <div className="mb-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                  <div className="flex items-center gap-2 font-semibold text-sm text-white/90 mb-3">
                                    <Sparkles className="h-4 w-4" style={{ color: a.from }} />
                                    Key Insights
                                  </div>
                                  <ul className="grid sm:grid-cols-2 gap-2">
                                    {section.keyPoints.map((point, i) => (
                                      <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 * i }}
                                        className="flex items-start gap-2 text-sm text-white/70"
                                      >
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                                          style={{ background: `linear-gradient(135deg,${a.from},${a.to})` }} />
                                        <span>{point}</span>
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {section.codeExample && (
                                <motion.div
                                  initial={false}
                                  animate={{ height: isActive ? "auto" : 220 }}
                                  className="relative overflow-hidden rounded-xl border border-white/10"
                                >
                                  <div className="flex items-center justify-between px-4 py-2 bg-white/[0.03] border-b border-white/5">
                                    <div className="flex items-center gap-2 text-xs font-mono text-white/60">
                                      <div className="flex gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                                      </div>
                                      <Code className="w-3.5 h-3.5 ml-2" /> Java
                                    </div>
                                    <button
                                      onClick={() => setActiveIdx(isActive ? null : index)}
                                      className="text-xs text-white/60 hover:text-white transition-colors font-mono"
                                    >
                                      {isActive ? "Collapse −" : "Expand +"}
                                    </button>
                                  </div>
                                  <pre className="p-4 overflow-x-auto text-xs leading-relaxed bg-[#05050f]">
                                    <code className="text-white/85 font-mono">{section.codeExample}</code>
                                  </pre>
                                  {!isActive && (
                                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16"
                                      style={{ background: "linear-gradient(180deg, transparent, #05050f 90%)" }} />
                                  )}
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {filtered.length === 0 && (
                  <div className="text-center py-16 text-white/50">
                    <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
                    <p>No sections match "{query}"</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="practice" className="mt-4">
            <ScrollArea className="h-[64vh] pr-3">
              {content.practiceProblems && content.practiceProblems.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {content.practiceProblems.map((problem, index) => {
                    const diff = problem.difficulty.toLowerCase();
                    const diffColor =
                      diff === "easy" ? { from: "#10b981", to: "#84cc16" } :
                      diff === "medium" ? { from: "#f59e0b", to: "#ef4444" } :
                      { from: "#ef4444", to: "#ec4899" };
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="relative group"
                      >
                        <div className="absolute -inset-px rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity"
                          style={{ background: `linear-gradient(135deg,${diffColor.from},${diffColor.to})` }} />
                        <div className="relative rounded-2xl bg-[#0b0b1f]/90 backdrop-blur-xl p-5 border border-white/5 h-full flex flex-col">
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <h4 className="text-lg font-semibold text-white leading-snug">{problem.title}</h4>
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white whitespace-nowrap"
                              style={{ background: `linear-gradient(135deg,${diffColor.from},${diffColor.to})` }}
                            >
                              {problem.difficulty}
                            </span>
                          </div>
                          <p className="text-white/65 text-sm leading-relaxed flex-1">{problem.description}</p>
                          <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-xs text-white/50 font-mono">
                            <Zap className="w-3.5 h-3.5" style={{ color: diffColor.from }} />
                            Solve in the in-browser compiler
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16 text-white/50">
                  <Code className="h-12 w-12 mx-auto mb-4 opacity-40" />
                  <p>Practice problems coming soon!</p>
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
