import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Code, BookOpen, Circle, ImageIcon, LucideIcon } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";

export interface ThemeConfig {
  icon: LucideIcon;
  gradientFrom: string;
  gradientTo: string;
  titleGradient: string;
  tabBg: string;
  tabActive: string;
  accentColor: string;
  accentText: string;
  borderColor: string;
  codeLabel: string;
  practiceHint: string;
  diagramLabel: string;
  sectionStyles: {
    border: string;
    gradient: string;
    badge: string;
    icon: LucideIcon;
  }[];
  getCategoryFn: (title: string) => string;
  getDiagramFn?: (title: string) => string | null;
}

interface ThemedContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
  theme: ThemeConfig;
}

export const ThemedContentModal = ({ open, onOpenChange, title, content, topicId, theme }: ThemedContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();
  const ThemeIcon = theme.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} text-white`}>
              <ThemeIcon className="h-6 w-6" />
            </div>
            <div>
              <DialogTitle className={`text-2xl font-bold bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}>
                {title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{content.overview}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Badge className={`${theme.accentColor} ${theme.accentText} ${theme.borderColor}`}>{content.sections.length} Sections</Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="learn" className="w-full">
          <TabsList className={`grid w-full grid-cols-2 ${theme.tabBg}`}>
            <TabsTrigger value="learn" className={`gap-2 ${theme.tabActive}`}>
              <BookOpen className="h-4 w-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className={`gap-2 ${theme.tabActive}`}>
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
                  const style = theme.sectionStyles[index % theme.sectionStyles.length];
                  const SectionIcon = style.icon;
                  const category = theme.getCategoryFn(section.title);
                  const diagram = theme.getDiagramFn?.(section.title) || section.image;

                  return (
                    <Card
                      key={index}
                      className={`p-0 overflow-hidden border-l-4 transition-all ${
                        isComplete ? "border-l-green-500" : style.border
                      }`}
                    >
                      <div className={`px-6 py-3 bg-gradient-to-r ${isComplete ? "from-green-500/10" : style.gradient} flex items-center justify-between`}>
                        <div className="flex items-center gap-2">
                          <SectionIcon className={`h-4 w-4 ${isComplete ? "text-green-500" : ""}`} />
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                            {category}
                          </span>
                          <span className="text-xs text-muted-foreground">Section {index + 1} of {content.sections.length}</span>
                        </div>
                        <button
                          onClick={() => toggleSectionComplete(topicId, sectionId)}
                          className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                          title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                        >
                          {isComplete ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                          )}
                        </button>
                      </div>

                      <div className="p-6 pt-4">
                        <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-500" : "text-card-foreground"}`}>
                          {section.title}
                        </h3>

                        {diagram && (
                          <div className="mb-4 rounded-lg overflow-hidden border border-border/50 bg-muted/30">
                            <div className={`flex items-center gap-2 px-3 py-2 bg-gradient-to-r ${theme.tabBg} border-b border-border/50`}>
                              <ImageIcon className={`h-3.5 w-3.5 ${theme.accentText}`} />
                              <span className={`text-xs font-semibold ${theme.accentText}`}>{theme.diagramLabel}</span>
                            </div>
                            <img
                              src={diagram}
                              alt={`Diagram for ${section.title}`}
                              className="w-full max-h-64 object-contain p-2"
                            />
                          </div>
                        )}

                        <p className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
                          {section.content}
                        </p>

                        {section.keyPoints && (
                          <div className={`mb-4 p-4 rounded-lg bg-gradient-to-r ${theme.tabBg} border ${theme.borderColor}`}>
                            <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                              <CheckCircle2 className={`h-4 w-4 ${theme.accentText}`} />
                              <span className={theme.accentText}>Key Points</span>
                            </div>
                            <ul className="space-y-1.5 ml-6">
                              {section.keyPoints.map((point, i) => (
                                <li key={i} className={`text-sm text-muted-foreground list-disc marker:${theme.accentText}`}>
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {section.codeExample && (
                          <div className="mt-4">
                            <div className={`flex items-center gap-2 px-3 py-2 bg-gradient-to-r ${theme.gradientFrom}/30 ${theme.gradientTo}/30 rounded-t-lg border border-b-0 ${theme.borderColor}`}>
                              <Code className={`h-4 w-4 ${theme.accentText}`} />
                              <span className={`text-sm font-semibold ${theme.accentText}`}>{theme.codeLabel}</span>
                            </div>
                            <pre className={`bg-[hsl(var(--code-bg))] p-4 rounded-b-lg overflow-x-auto text-xs border border-t-0 ${theme.borderColor}`}>
                              <code className="text-blue-100">{section.codeExample}</code>
                            </pre>
                          </div>
                        )}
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
                    <Card key={index} className={`p-6 border-l-4 ${theme.sectionStyles[0].border} hover:shadow-lg transition-all`}>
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
                      <div className={`mt-4 text-sm ${theme.accentText} opacity-80 flex items-center gap-2`}>
                        <ThemeIcon className="h-4 w-4" />
                        {theme.practiceHint}
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <div className={`p-4 rounded-full ${theme.accentColor} w-fit mx-auto mb-4`}>
                    <Code className={`h-12 w-12 ${theme.accentText} opacity-50`} />
                  </div>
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
