import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Code, BookOpen, Circle, Leaf, Server, Shield, Database, Layers, Zap, ImageIcon } from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";

// Import Spring diagrams
import springIocDiagram from "@/assets/diagrams/spring-ioc-container.png";
import springBeanLifecycle from "@/assets/diagrams/spring-bean-lifecycle.png";
import springMvcFlow from "@/assets/diagrams/spring-mvc-flow.png";
import springBootAuto from "@/assets/diagrams/spring-boot-autoconfiguration.png";
import springSecurityFlow from "@/assets/diagrams/spring-security-flow.png";
import springDataJpa from "@/assets/diagrams/spring-data-jpa.png";

interface SpringContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

// Map section keywords to diagrams
const getDiagramForSection = (title: string): string | null => {
  const t = title.toLowerCase();
  if (t.includes("ioc") || t.includes("dependency injection") || t.includes("spring core")) return springIocDiagram;
  if (t.includes("bean") && (t.includes("lifecycle") || t.includes("scope"))) return springBeanLifecycle;
  if (t.includes("mvc") || t.includes("controller") || t.includes("rest api") || t.includes("dispatcher")) return springMvcFlow;
  if (t.includes("boot") || t.includes("auto-config") || t.includes("starter")) return springBootAuto;
  if (t.includes("security") || t.includes("jwt") || t.includes("authentication") || t.includes("authorization")) return springSecurityFlow;
  if (t.includes("jpa") || t.includes("data") || t.includes("repository") || t.includes("entity") || t.includes("hibernate")) return springDataJpa;
  return null;
};

// Color scheme per section type
const getSectionStyle = (index: number) => {
  const styles = [
    { border: "border-l-emerald-500", gradient: "from-emerald-500/10 to-transparent", badge: "bg-emerald-500/20 text-emerald-400", icon: Leaf },
    { border: "border-l-cyan-500", gradient: "from-cyan-500/10 to-transparent", badge: "bg-cyan-500/20 text-cyan-400", icon: Server },
    { border: "border-l-teal-500", gradient: "from-teal-500/10 to-transparent", badge: "bg-teal-500/20 text-teal-400", icon: Layers },
    { border: "border-l-green-500", gradient: "from-green-500/10 to-transparent", badge: "bg-green-500/20 text-green-400", icon: Database },
    { border: "border-l-lime-500", gradient: "from-lime-500/10 to-transparent", badge: "bg-lime-500/20 text-lime-400", icon: Zap },
    { border: "border-l-sky-500", gradient: "from-sky-500/10 to-transparent", badge: "bg-sky-500/20 text-sky-400", icon: Shield },
  ];
  return styles[index % styles.length];
};

// Get section category badge
const getSectionCategory = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes("introduction") || t.includes("overview") || t.includes("complete course")) return "🌱 Introduction";
  if (t.includes("ioc") || t.includes("dependency") || t.includes("bean")) return "🔧 Core";
  if (t.includes("boot") || t.includes("auto") || t.includes("starter")) return "🚀 Boot";
  if (t.includes("mvc") || t.includes("controller") || t.includes("rest")) return "🌐 Web";
  if (t.includes("jpa") || t.includes("data") || t.includes("repository")) return "💾 Data";
  if (t.includes("security") || t.includes("jwt") || t.includes("auth")) return "🔒 Security";
  if (t.includes("micro") || t.includes("eureka") || t.includes("gateway")) return "☁️ Cloud";
  if (t.includes("aop") || t.includes("aspect")) return "✂️ AOP";
  if (t.includes("test")) return "🧪 Testing";
  if (t.includes("deploy") || t.includes("docker") || t.includes("production")) return "📦 Deploy";
  if (t.includes("cach")) return "⚡ Cache";
  if (t.includes("messag") || t.includes("kafka") || t.includes("rabbit")) return "📨 Messaging";
  return "📖 Module";
};

export const SpringContentModal = ({ open, onOpenChange, title, content, topicId }: SpringContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{content.overview}</p>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="learn" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10">
            <TabsTrigger value="learn" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white">
              <BookOpen className="h-4 w-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white">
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
                  const diagram = getDiagramForSection(section.title);
                  const category = getSectionCategory(section.title);

                  return (
                    <Card
                      key={index}
                      className={`p-0 overflow-hidden border-l-4 transition-all ${
                        isComplete ? "border-l-green-500" : style.border
                      }`}
                    >
                      {/* Colorful section header */}
                      <div className={`px-6 py-3 bg-gradient-to-r ${isComplete ? "from-green-500/10" : style.gradient} flex items-center justify-between`}>
                        <div className="flex items-center gap-2">
                          <SectionIcon className={`h-4 w-4 ${isComplete ? "text-green-500" : ""}`} />
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                            {category}
                          </span>
                          <span className="text-xs text-muted-foreground">Section {index + 1}</span>
                        </div>
                        <button
                          onClick={() => toggleSectionComplete(topicId, sectionId)}
                          className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                          title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                        >
                          {isComplete ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground hover:text-emerald-500 transition-colors" />
                          )}
                        </button>
                      </div>

                      <div className="p-6 pt-4">
                        <h3 className={`text-xl font-bold mb-3 ${isComplete ? "text-green-500" : "text-card-foreground"}`}>
                          {section.title}
                        </h3>

                        {/* Diagram image if available */}
                        {diagram && (
                          <div className="mb-4 rounded-lg overflow-hidden border border-border/50 bg-muted/30">
                            <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border-b border-border/50">
                              <ImageIcon className="h-3.5 w-3.5 text-emerald-500" />
                              <span className="text-xs font-semibold text-emerald-400">Visual Diagram</span>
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
                          <div className="mb-4 p-4 rounded-lg bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20">
                            <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                              <span className="text-emerald-400">Key Points</span>
                            </div>
                            <ul className="space-y-1.5 ml-6">
                              {section.keyPoints.map((point, i) => (
                                <li key={i} className="text-sm text-muted-foreground list-disc marker:text-emerald-500">
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {section.codeExample && (
                          <div className="mt-4">
                            <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-emerald-900/50 to-cyan-900/50 rounded-t-lg border border-b-0 border-emerald-500/20">
                              <Code className="h-4 w-4 text-emerald-400" />
                              <span className="text-sm font-semibold text-emerald-400">Java Code</span>
                            </div>
                            <pre className="bg-[hsl(var(--code-bg))] p-4 rounded-b-lg overflow-x-auto text-xs border border-t-0 border-emerald-500/20">
                              <code className="text-emerald-100">{section.codeExample}</code>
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
                    <Card key={index} className="p-6 border-l-4 border-l-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 transition-all">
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
                      <div className="mt-4 text-sm text-emerald-400/80 flex items-center gap-2">
                        <Leaf className="h-4 w-4" />
                        Try implementing this in your Spring Boot project
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <div className="p-4 rounded-full bg-emerald-500/10 w-fit mx-auto mb-4">
                    <Code className="h-12 w-12 text-emerald-500 opacity-50" />
                  </div>
                  <p>Practice problems coming soon!</p>
                  <p className="text-sm mt-2">Apply these concepts in your own Spring Boot projects</p>
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
