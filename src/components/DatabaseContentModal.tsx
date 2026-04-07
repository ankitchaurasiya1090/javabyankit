import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Code, BookOpen, Circle, Database, Table, Key, Search, Gauge, Shield, Sparkles } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface DatabaseContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

const getSectionStyle = (index: number) => {
  const styles = [
    { border: "border-l-orange-500", gradient: "from-orange-500/10 to-transparent", badge: "bg-orange-500/20 text-orange-400", icon: Database },
    { border: "border-l-amber-500", gradient: "from-amber-500/10 to-transparent", badge: "bg-amber-500/20 text-amber-400", icon: Table },
    { border: "border-l-yellow-500", gradient: "from-yellow-500/10 to-transparent", badge: "bg-yellow-500/20 text-yellow-400", icon: Key },
    { border: "border-l-red-500", gradient: "from-red-500/10 to-transparent", badge: "bg-red-500/20 text-red-400", icon: Search },
    { border: "border-l-rose-500", gradient: "from-rose-500/10 to-transparent", badge: "bg-rose-500/20 text-rose-400", icon: Gauge },
    { border: "border-l-pink-500", gradient: "from-pink-500/10 to-transparent", badge: "bg-pink-500/20 text-pink-400", icon: Shield },
  ];
  return styles[index % styles.length];
};

const getSectionCategory = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes("fundamental") || t.includes("rdbms")) return "🏛️ Fundamentals";
  if (t.includes("normal")) return "📐 Normalization";
  if (t.includes("join")) return "🔗 Joins";
  if (t.includes("subquer") || t.includes("cte")) return "🔍 Advanced SQL";
  if (t.includes("index") || t.includes("performance")) return "⚡ Performance";
  if (t.includes("transaction") || t.includes("acid")) return "🔐 Transactions";
  if (t.includes("optimi")) return "🚀 Optimization";
  if (t.includes("nosql") || t.includes("mongo") || t.includes("redis")) return "🌐 NoSQL";
  return "📖 SQL";
};

const sectionVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export const DatabaseContentModal = ({ open, onOpenChange, title, content, topicId }: DatabaseContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Database className="h-6 w-6" />
            </motion.div>
            <div>
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                {title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{content.overview}</p>
            </div>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 mt-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">{content.sections.length} Sections</Badge>
            <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">SQL & NoSQL</Badge>
          </motion.div>
        </DialogHeader>

        <Tabs defaultValue="learn" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-orange-500/10 to-amber-500/10">
            <TabsTrigger value="learn" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white transition-all duration-300">
              <BookOpen className="h-4 w-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white transition-all duration-300">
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
                        className={`p-0 overflow-hidden border-l-4 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 ${
                          isComplete ? "border-l-green-500" : style.border
                        }`}
                      >
                        <div className={`px-6 py-3 bg-gradient-to-r ${isComplete ? "from-green-500/10" : style.gradient} flex items-center justify-between`}>
                          <div className="flex items-center gap-2">
                            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                              <SectionIcon className={`h-4 w-4 ${isComplete ? "text-green-500" : ""}`} />
                            </motion.div>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}>{category}</span>
                            <span className="text-xs text-muted-foreground">Section {index + 1}</span>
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
                                  <Circle className="h-5 w-5 text-muted-foreground hover:text-orange-500 transition-colors" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        </div>

                        <div className="p-6 pt-4">
                          <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-500" : "text-card-foreground"}`}>
                            {section.title}
                          </h3>

                          <p className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
                            {section.content}
                          </p>

                          {section.keyPoints && (
                            <motion.div
                              className="mb-4 p-4 rounded-lg bg-gradient-to-r from-orange-500/5 to-amber-500/5 border border-orange-500/20"
                              initial={{ opacity: 0, x: -15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.07 + 0.3 }}
                            >
                              <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                                <Sparkles className="h-4 w-4 text-orange-500" />
                                <span className="text-orange-400">Key Points</span>
                              </div>
                              <ul className="space-y-1.5 ml-6">
                                {section.keyPoints.map((point, i) => (
                                  <motion.li
                                    key={i}
                                    className="text-sm text-muted-foreground list-disc marker:text-orange-500"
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
                              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-t-lg border border-b-0 border-orange-500/20">
                                <Code className="h-4 w-4 text-orange-400" />
                                <span className="text-sm font-semibold text-orange-400">SQL Code</span>
                              </div>
                              <pre className="bg-[hsl(var(--code-bg))] p-4 rounded-b-lg overflow-x-auto text-xs border border-t-0 border-orange-500/20">
                                <code className="text-orange-100">{section.codeExample}</code>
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
                      transition={{ delay: index * 0.08 }}
                    >
                      <Card className="p-6 border-l-4 border-l-orange-500 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300 hover:scale-[1.01]">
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
                        <div className="mt-4 text-sm text-orange-400/80 flex items-center gap-2">
                          <Database className="h-4 w-4" />
                          Practice this SQL query in your database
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
                  <div className="p-4 rounded-full bg-orange-500/10 w-fit mx-auto mb-4">
                    <Code className="h-12 w-12 text-orange-500 opacity-50" />
                  </div>
                  <p>Practice problems coming soon!</p>
                </motion.div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
