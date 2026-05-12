import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Code, BookOpen, Circle, Coffee, Box, Layers, Zap, Shield, FileCode, ImageIcon, Cpu, Database, Sparkles } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface CoreJavaContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

const getSectionStyle = (index: number) => {
  const styles = [
    { border: "border-l-blue-500", gradient: "from-blue-500/10 to-transparent", badge: "bg-blue-500/20 text-blue-400", icon: Coffee, glow: "shadow-blue-500/20" },
    { border: "border-l-indigo-500", gradient: "from-indigo-500/10 to-transparent", badge: "bg-indigo-500/20 text-indigo-400", icon: Cpu, glow: "shadow-indigo-500/20" },
    { border: "border-l-violet-500", gradient: "from-violet-500/10 to-transparent", badge: "bg-violet-500/20 text-violet-400", icon: Box, glow: "shadow-violet-500/20" },
    { border: "border-l-purple-500", gradient: "from-purple-500/10 to-transparent", badge: "bg-purple-500/20 text-purple-400", icon: Layers, glow: "shadow-purple-500/20" },
    { border: "border-l-sky-500", gradient: "from-sky-500/10 to-transparent", badge: "bg-sky-500/20 text-sky-400", icon: Zap, glow: "shadow-sky-500/20" },
    { border: "border-l-fuchsia-500", gradient: "from-fuchsia-500/10 to-transparent", badge: "bg-fuchsia-500/20 text-fuchsia-400", icon: Shield, glow: "shadow-fuchsia-500/20" },
    { border: "border-l-cyan-500", gradient: "from-cyan-500/10 to-transparent", badge: "bg-cyan-500/20 text-cyan-400", icon: FileCode, glow: "shadow-cyan-500/20" },
    { border: "border-l-rose-500", gradient: "from-rose-500/10 to-transparent", badge: "bg-rose-500/20 text-rose-400", icon: Database, glow: "shadow-rose-500/20" },
  ];
  return styles[index % styles.length];
};

const getSectionCategory = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes("introduction") || t.includes("jvm") || t.includes("jdk")) return "☕ Basics";
  if (t.includes("data type") || t.includes("variable") || t.includes("operator")) return "📊 Fundamentals";
  if (t.includes("control") || t.includes("loop") || t.includes("if") || t.includes("switch")) return "🔀 Flow Control";
  if (t.includes("array")) return "📦 Arrays";
  if (t.includes("string")) return "🔤 Strings";
  if (t.includes("method") || t.includes("recursion")) return "⚙️ Methods";
  if (t.includes("class") || t.includes("object") || t.includes("constructor")) return "🏗️ OOP Core";
  if (t.includes("this") || t.includes("static")) return "🔑 Keywords";
  if (t.includes("inherit")) return "🧬 Inheritance";
  if (t.includes("polymorph")) return "🎭 Polymorphism";
  if (t.includes("encapsul")) return "🔒 Encapsulation";
  if (t.includes("abstract")) return "🎨 Abstraction";
  if (t.includes("package") || t.includes("access")) return "📁 Packages";
  if (t.includes("exception")) return "⚠️ Exceptions";
  if (t.includes("collection") || t.includes("list") || t.includes("map") || t.includes("set")) return "📚 Collections";
  if (t.includes("generic")) return "🔷 Generics";
  if (t.includes("thread") || t.includes("concurr")) return "⚡ Threading";
  if (t.includes("lambda") || t.includes("stream") || t.includes("java 8") || t.includes("modern")) return "🚀 Modern Java";
  if (t.includes("i/o") || t.includes("file") || t.includes("stream")) return "📄 I/O";
  if (t.includes("inner class")) return "🔲 Inner Classes";
  if (t.includes("jdbc") || t.includes("database")) return "💾 JDBC";
  return "📖 Module";
};

const sectionVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export const CoreJavaContentModal = ({ open, onOpenChange, title, content, topicId }: CoreJavaContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden border-blue-500/20 bg-gradient-to-br from-[#030014] via-[#0a0420] to-[#030014]">
        {/* Animated background orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
          <motion.div
            className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
            animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-purple-500/20 blur-3xl"
            animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/3 right-1/4 w-56 h-56 rounded-full bg-indigo-500/15 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative z-10">
        <DialogHeader>
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <motion.div
              className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-blue-500/40 relative"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Coffee className="h-7 w-7" />
              <motion.span
                className="absolute inset-0 rounded-2xl border-2 border-blue-400/50"
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </motion.div>
            <div>
              <DialogTitle className="text-3xl font-extrabold bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent tracking-tight">
                {title}
              </DialogTitle>
              <p className="text-sm text-blue-200/70 mt-1">{content.overview}</p>
            </div>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 mt-3 flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">☕ {content.sections.length} Sections</Badge>
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">🎯 Beginner → Advanced</Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">✨ Verified Content</Badge>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">🚀 Java 21+ Ready</Badge>
          </motion.div>
        </DialogHeader>

        <Tabs defaultValue="learn" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10">
            <TabsTrigger value="learn" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white transition-all duration-300">
              <BookOpen className="h-4 w-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white transition-all duration-300">
              <Code className="h-4 w-4" />
              Practice
            </TabsTrigger>
          </TabsList>

          <TabsContent value="learn">
            <ScrollArea className="h-[60vh] pr-4">
              <div className="space-y-6">
                {content.sections.map((section, index) => {
                  const sectionId = `section-${index}`;
                  const isComplete = isSectionComplete(topicId, sectionId);
                  const style = getSectionStyle(index);
                  const SectionIcon = style.icon;
                  const category = getSectionCategory(section.title);

                  return (
                    <motion.div
                      key={index}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={sectionVariants}
                    >
                      <Card
                        className={`p-0 overflow-hidden border-l-4 transition-all duration-300 hover:shadow-lg hover:${style.glow} ${
                          isComplete ? "border-l-green-500" : style.border
                        }`}
                      >
                        <div className={`px-6 py-3 bg-gradient-to-r ${isComplete ? "from-green-500/10" : style.gradient} flex items-center justify-between`}>
                          <div className="flex items-center gap-2">
                            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                              <SectionIcon className={`h-4 w-4 ${isComplete ? "text-green-500" : ""}`} />
                            </motion.div>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                              {category}
                            </span>
                            <span className="text-xs text-muted-foreground">Section {index + 1} of {content.sections.length}</span>
                          </div>
                          <motion.button
                            onClick={() => toggleSectionComplete(topicId, sectionId)}
                            className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                            title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.85 }}
                          >
                            <AnimatePresence mode="wait">
                              {isComplete ? (
                                <motion.div key="done" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300 }}>
                                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                                </motion.div>
                              ) : (
                                <motion.div key="todo" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                  <Circle className="h-5 w-5 text-muted-foreground hover:text-blue-500 transition-colors" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        </div>

                        <div className="p-6 pt-4">
                          <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-500" : "text-card-foreground"}`}>
                            {section.title}
                          </h3>

                          {section.image && (
                            <motion.div
                              className="mb-4 rounded-lg overflow-hidden border border-border/50 bg-muted/30"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.07 + 0.2 }}
                            >
                              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-b border-border/50">
                                <ImageIcon className="h-3.5 w-3.5 text-blue-500" />
                                <span className="text-xs font-semibold text-blue-400">Visual Reference</span>
                              </div>
                              <img src={section.image} alt={`Diagram for ${section.title}`} className="w-full max-h-64 object-contain p-2" />
                            </motion.div>
                          )}

                          <p className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
                            {section.content}
                          </p>

                          {section.keyPoints && (
                            <motion.div
                              className="mb-4 p-4 rounded-lg bg-gradient-to-r from-blue-500/5 to-indigo-500/5 border border-blue-500/20"
                              initial={{ opacity: 0, x: -15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.07 + 0.3 }}
                            >
                              <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                                <Sparkles className="h-4 w-4 text-blue-500" />
                                <span className="text-blue-400">Key Points</span>
                              </div>
                              <ul className="space-y-1.5 ml-6">
                                {section.keyPoints.map((point, i) => (
                                  <motion.li
                                    key={i}
                                    className="text-sm text-muted-foreground list-disc marker:text-blue-500"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.07 + 0.3 + i * 0.04 }}
                                  >
                                    {point}
                                  </motion.li>
                                ))}
                              </ul>
                            </motion.div>
                          )}

                          {section.codeExample && (
                            <motion.div
                              className="mt-4"
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.07 + 0.4 }}
                            >
                              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-t-lg border border-b-0 border-blue-500/20">
                                <Code className="h-4 w-4 text-blue-400" />
                                <span className="text-sm font-semibold text-blue-400">Java Code</span>
                              </div>
                              <pre className="bg-[hsl(var(--code-bg))] p-4 rounded-b-lg overflow-x-auto text-xs border border-t-0 border-blue-500/20">
                                <code className="text-blue-100">{section.codeExample}</code>
                              </pre>
                            </motion.div>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="practice">
            <ScrollArea className="h-[60vh] pr-4">
              {content.practiceProblems && content.practiceProblems.length > 0 ? (
                <div className="space-y-4">
                  {content.practiceProblems.map((problem, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                    >
                      <Card className="p-6 border-l-4 border-l-blue-500 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 hover:scale-[1.01]">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-lg font-semibold">{problem.title}</h4>
                          <Badge
                            className={
                              problem.difficulty === "Easy"
                                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                : problem.difficulty === "Medium"
                                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                                : "bg-red-500/20 text-red-400 border-red-500/30"
                            }
                          >
                            {problem.difficulty}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{problem.description}</p>
                        <div className="mt-4 text-sm text-blue-400/80 flex items-center gap-2">
                          <Coffee className="h-4 w-4" />
                          Try implementing this in your Java IDE
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  className="text-center py-12 text-muted-foreground"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="p-4 rounded-full bg-blue-500/10 w-fit mx-auto mb-4">
                    <Code className="h-12 w-12 text-blue-500 opacity-50" />
                  </div>
                  <p>Practice problems coming soon!</p>
                </motion.div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};
