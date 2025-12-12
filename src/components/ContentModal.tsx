import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2, Code, BookOpen, Circle } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";

interface ContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

export const ContentModal = ({ open, onOpenChange, title, content, topicId }: ContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          <p className="text-muted-foreground">{content.overview}</p>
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
                    <Card 
                      key={index} 
                      className={`p-6 border-l-4 transition-all ${
                        isComplete 
                          ? "border-l-green-500 bg-green-500/5" 
                          : "border-l-primary"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => toggleSectionComplete(topicId, sectionId)}
                          className="mt-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                          title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                        >
                          {isComplete ? (
                            <CheckCircle2 className="h-6 w-6 text-green-500" />
                          ) : (
                            <Circle className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                          )}
                        </button>
                        
                        <div className="flex-1">
                          <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-600" : "text-card-foreground"}`}>
                            {section.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {section.content}
                          </p>
                          
                          {section.keyPoints && (
                            <div className="mb-4 space-y-2">
                              <div className="flex items-center gap-2 font-semibold text-sm">
                                <CheckCircle2 className="h-4 w-4 text-secondary" />
                                Key Points
                              </div>
                              <ul className="space-y-2 ml-6">
                                {section.keyPoints.map((point, i) => (
                                  <li key={i} className="text-sm text-muted-foreground list-disc">
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {section.codeExample && (
                            <div className="mt-4">
                              <div className="flex items-center gap-2 mb-2 text-sm font-semibold">
                                <Code className="h-4 w-4 text-accent" />
                                Code Example
                              </div>
                              <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-xs">
                                <code>{section.codeExample}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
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
                    <Card key={index} className="p-6 hover:shadow-[var(--shadow-hover)] transition-all">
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
                        💡 Try implementing this problem yourself to solidify your understanding
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Practice problems coming soon!</p>
                  <p className="text-sm mt-2">Apply these concepts in your own projects</p>
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
