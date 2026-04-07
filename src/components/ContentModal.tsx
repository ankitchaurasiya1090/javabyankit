import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Code, BookOpen, Circle, Sparkles } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface ContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export const ContentModal = ({ open, onOpenChange, title, content, topicId }: ContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
            <p className="text-muted-foreground">{content.overview}</p>
          </motion.div>
        </DialogHeader>
        
        <Tabs defaultValue="learn" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="learn" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2">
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

                  return (
                    <motion.div
                      key={index}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={sectionVariants}
                    >
                      <Card 
                        className={`p-6 border-l-4 transition-all hover:shadow-lg hover:shadow-primary/5 ${
                          isComplete 
                            ? "border-l-green-500 bg-green-500/5" 
                            : "border-l-primary"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <motion.button
                            onClick={() => toggleSectionComplete(topicId, sectionId)}
                            className="mt-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                            title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <AnimatePresence mode="wait">
                              {isComplete ? (
                                <motion.div
                                  key="complete"
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0 }}
                                  transition={{ type: "spring", stiffness: 300 }}
                                >
                                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                                </motion.div>
                              ) : (
                                <motion.div
                                  key="incomplete"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                >
                                  <Circle className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.button>
                          
                          <div className="flex-1">
                            <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-600" : "text-card-foreground"}`}>
                              {section.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 leading-relaxed">
                              {section.content}
                            </p>
                            
                            {section.keyPoints && (
                              <motion.div
                                className="mb-4 space-y-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.08 + 0.3 }}
                              >
                                <div className="flex items-center gap-2 font-semibold text-sm">
                                  <Sparkles className="h-4 w-4 text-secondary" />
                                  Key Points
                                </div>
                                <ul className="space-y-2 ml-6">
                                  {section.keyPoints.map((point, i) => (
                                    <motion.li
                                      key={i}
                                      className="text-sm text-muted-foreground list-disc"
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: index * 0.08 + 0.3 + i * 0.05 }}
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
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 + 0.4 }}
                              >
                                <div className="flex items-center gap-2 mb-2 text-sm font-semibold">
                                  <Code className="h-4 w-4 text-accent" />
                                  Code Example
                                </div>
                                <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-xs">
                                  <code>{section.codeExample}</code>
                                </pre>
                              </motion.div>
                            )}
                          </div>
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
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="p-6 hover:shadow-[var(--shadow-hover)] transition-all hover:scale-[1.01] cursor-default">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-lg font-semibold">{problem.title}</h4>
                          <Badge 
                            variant={
                              problem.difficulty === "Easy" ? "default" : 
                              problem.difficulty === "Medium" ? "secondary" : 
                              "destructive"
                            }
                          >
                            {problem.difficulty}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{problem.description}</p>
                        <div className="mt-4 text-sm text-muted-foreground">
                          💡 Try implementing this problem yourself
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
                  <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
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
