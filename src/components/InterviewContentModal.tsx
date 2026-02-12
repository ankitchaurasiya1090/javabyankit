import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  CheckCircle2, 
  Code, 
  BookOpen, 
  Circle, 
  Clock, 
  Database, 
  Lightbulb, 
  AlertTriangle,
  Target,
  Zap,
  FileCode2,
  Play,
  ChevronRight,
  Layers,
  Binary,
  GitBranch,
  Snail,
  Rocket,
  Image as ImageIcon
} from "lucide-react";
import { TopicContent } from "@/data/courseContent";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";

// Import diagram images
import twoSumDiagram from "@/assets/diagrams/two-sum-diagram.png";
import binarySearchDiagram from "@/assets/diagrams/binary-search-diagram.png";
import linkedListDiagram from "@/assets/diagrams/linked-list-reversal.png";
import treeTraversalDiagram from "@/assets/diagrams/tree-traversal-diagram.png";
import stackDiagram from "@/assets/diagrams/stack-operations.png";
import slidingWindowDiagram from "@/assets/diagrams/sliding-window-diagram.png";
// New comparison diagrams
import twoSumBruteForceDiagram from "@/assets/diagrams/two-sum-brute-force.png";
import twoSumOptimalDiagram from "@/assets/diagrams/two-sum-optimal.png";
import binarySearchComparisonDiagram from "@/assets/diagrams/binary-search-comparison.png";
import kadanesAlgorithmDiagram from "@/assets/diagrams/kadanes-algorithm.png";
import reverseLinkedListStepsDiagram from "@/assets/diagrams/reverse-linked-list-steps.png";
import validParenthesesStackDiagram from "@/assets/diagrams/valid-parentheses-stack.png";
// New algorithm diagrams
import slidingWindowTechniqueDiagram from "@/assets/diagrams/sliding-window-technique.png";
import dpFibonacciDiagram from "@/assets/diagrams/dynamic-programming-fibonacci.png";
import bfsGraphDiagram from "@/assets/diagrams/bfs-graph-traversal.png";
import dfsGraphDiagram from "@/assets/diagrams/dfs-graph-traversal.png";
import dpKnapsackDiagram from "@/assets/diagrams/dp-knapsack.png";
import dpLcsDiagram from "@/assets/diagrams/dp-lcs.png";

interface InterviewContentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  content: TopicContent;
  topicId: string;
}

// Map keywords to diagrams
const getDiagramForSection = (title: string): { overview?: string; bruteForce?: string; optimal?: string } => {
  const lowerTitle = title.toLowerCase();
  
  if (lowerTitle.includes("two sum")) {
    return { 
      overview: twoSumDiagram, 
      bruteForce: twoSumBruteForceDiagram, 
      optimal: twoSumOptimalDiagram 
    };
  }
  if (lowerTitle.includes("binary search")) {
    return { 
      overview: binarySearchDiagram, 
      bruteForce: binarySearchComparisonDiagram, 
      optimal: binarySearchComparisonDiagram 
    };
  }
  if (lowerTitle.includes("reverse") && lowerTitle.includes("linked")) {
    return { 
      overview: linkedListDiagram, 
      optimal: reverseLinkedListStepsDiagram 
    };
  }
  if (lowerTitle.includes("tree") && (lowerTitle.includes("traversal") || lowerTitle.includes("inorder"))) {
    return { overview: treeTraversalDiagram };
  }
  if (lowerTitle.includes("stack") || lowerTitle.includes("valid parentheses") || lowerTitle.includes("balanced")) {
    return { 
      overview: stackDiagram, 
      optimal: validParenthesesStackDiagram 
    };
  }
  if (lowerTitle.includes("sliding window") || lowerTitle.includes("maximum sum subarray")) {
    return { overview: slidingWindowTechniqueDiagram, optimal: slidingWindowDiagram };
  }
  if (lowerTitle.includes("maximum subarray") || lowerTitle.includes("kadane")) {
    return { 
      overview: slidingWindowTechniqueDiagram, 
      optimal: kadanesAlgorithmDiagram 
    };
  }
  if (lowerTitle.includes("fibonacci") || lowerTitle.includes("climbing stairs") || lowerTitle.includes("dynamic programming")) {
    return { overview: dpFibonacciDiagram, optimal: dpFibonacciDiagram };
  }
  if (lowerTitle.includes("knapsack") || lowerTitle.includes("coin change") || lowerTitle.includes("house robber")) {
    return { overview: dpKnapsackDiagram, optimal: dpKnapsackDiagram };
  }
  if (lowerTitle.includes("longest common") || lowerTitle.includes("subsequence") || lowerTitle.includes("longest increasing")) {
    return { overview: dpLcsDiagram, optimal: dpLcsDiagram };
  }
  if (lowerTitle.includes("bfs") || lowerTitle.includes("breadth") || lowerTitle.includes("level order") || lowerTitle.includes("number of islands")) {
    return { overview: bfsGraphDiagram, optimal: bfsGraphDiagram };
  }
  if (lowerTitle.includes("dfs") || lowerTitle.includes("depth") || lowerTitle.includes("graph") || lowerTitle.includes("max depth")) {
    return { overview: dfsGraphDiagram, optimal: dfsGraphDiagram };
  }
  if (lowerTitle.includes("recursion") || lowerTitle.includes("recursive")) {
    return { overview: dpFibonacciDiagram };
  }
  return {};
};

// Get difficulty badge styling
const getDifficultyStyle = (title: string) => {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes("(easy)")) {
    return { bg: "bg-interview-easy-bg", text: "text-interview-easy", border: "border-interview-easy", label: "Easy" };
  }
  if (lowerTitle.includes("(medium)") || lowerTitle.includes("easy → medium")) {
    return { bg: "bg-interview-medium-bg", text: "text-interview-medium", border: "border-interview-medium", label: "Medium" };
  }
  if (lowerTitle.includes("(hard)")) {
    return { bg: "bg-interview-hard-bg", text: "text-interview-hard", border: "border-interview-hard", label: "Hard" };
  }
  return null;
};

// Get section type for styling
const getSectionType = (title: string) => {
  if (title.startsWith("##")) return "category";
  if (title.startsWith("#")) return "main";
  if (/^\d+\./.test(title)) return "question";
  return "content";
};

// Parse content for colored sections
const parseContent = (content: string, diagrams: { overview?: string; bruteForce?: string; optimal?: string }) => {
  const sections = content.split(/\n\n+/);
  return sections.map((section, index) => {
    // Problem Statement
    if (section.startsWith("**Problem Statement:**")) {
      return (
        <div key={index} className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-5 w-5 text-primary" />
            <span className="font-bold text-primary">Problem Statement</span>
          </div>
          <p className="text-card-foreground">{section.replace("**Problem Statement:**", "").trim()}</p>
        </div>
      );
    }
    
    // Constraints
    if (section.startsWith("**Constraints:**")) {
      return (
        <div key={index} className="bg-muted/50 border-l-4 border-muted-foreground p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-muted-foreground" />
            <span className="font-bold text-muted-foreground">Constraints</span>
          </div>
          <div className="text-sm text-card-foreground whitespace-pre-line">{section.replace("**Constraints:**", "").trim()}</div>
        </div>
      );
    }
    
    // Sample Input/Output
    if (section.startsWith("**Sample Input/Output:**")) {
      return (
        <div key={index} className="bg-secondary/10 border-l-4 border-secondary p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Play className="h-5 w-5 text-secondary" />
            <span className="font-bold text-secondary">Sample Input/Output</span>
          </div>
          <pre className="bg-code-bg text-primary-foreground p-3 rounded-lg text-sm overflow-x-auto">
            {section.replace("**Sample Input/Output:**", "").trim().replace(/```/g, "")}
          </pre>
        </div>
      );
    }

    // Quick Explanation (NEW)
    if (section.startsWith("**Quick Explanation:**")) {
      return (
        <div key={index} className="bg-gradient-to-r from-accent/20 to-primary/10 border-l-4 border-accent p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-accent" />
            <span className="font-bold text-accent">Quick Explanation</span>
          </div>
          <p className="text-card-foreground font-medium">{section.replace("**Quick Explanation:**", "").trim()}</p>
        </div>
      );
    }
    
    // Approach (Short) - legacy support
    if (section.startsWith("**Approach (Short):**")) {
      return (
        <div key={index} className="bg-accent/10 border-l-4 border-accent p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-accent" />
            <span className="font-bold text-accent">Quick Approach</span>
          </div>
          <p className="text-card-foreground font-medium">{section.replace("**Approach (Short):**", "").trim()}</p>
        </div>
      );
    }

    // BRUTE FORCE SOLUTION (NEW - with red/orange theme)
    if (section.startsWith("**Brute Force Solution:**") || section.startsWith("**🐌 Brute Force Solution:**")) {
      const cleanContent = section.replace(/\*\*🐌?\s*Brute Force Solution:\*\*/, "").trim();
      return (
        <div key={index} className="mb-6">
          <div className="bg-gradient-to-r from-destructive/20 via-interview-hard-bg to-interview-medium-bg border-2 border-destructive/30 rounded-xl overflow-hidden">
            <div className="bg-destructive/20 px-4 py-3 flex items-center gap-3 border-b border-destructive/20">
              <div className="p-2 rounded-lg bg-destructive/30">
                <Snail className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <span className="font-bold text-destructive text-lg">Brute Force Solution</span>
                <p className="text-xs text-destructive/70">Simple but slower approach</p>
              </div>
              <Badge className="ml-auto bg-destructive/20 text-destructive border-destructive">O(n²)</Badge>
            </div>
            <div className="p-4">
              {diagrams.bruteForce && (
                <div className="mb-4 p-3 bg-background/50 rounded-lg border border-destructive/20">
                  <div className="flex items-center gap-2 mb-2">
                    <ImageIcon className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-semibold text-card-foreground">Visual Explanation</span>
                  </div>
                  <img 
                    src={diagrams.bruteForce} 
                    alt="Brute force approach visualization" 
                    className="w-full max-w-xl mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}
              <div className="text-card-foreground whitespace-pre-line text-sm leading-relaxed">
                {cleanContent}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // OPTIMAL SOLUTION (NEW - with green theme)
    if (section.startsWith("**Optimal Solution:**") || section.startsWith("**🚀 Optimal Solution:**")) {
      const cleanContent = section.replace(/\*\*🚀?\s*Optimal Solution:\*\*/, "").trim();
      return (
        <div key={index} className="mb-6">
          <div className="bg-gradient-to-r from-interview-easy-bg via-interview-easy-bg/50 to-primary/10 border-2 border-interview-easy/50 rounded-xl overflow-hidden">
            <div className="bg-interview-easy/20 px-4 py-3 flex items-center gap-3 border-b border-interview-easy/30">
              <div className="p-2 rounded-lg bg-interview-easy/30">
                <Rocket className="h-5 w-5 text-interview-easy" />
              </div>
              <div>
                <span className="font-bold text-interview-easy text-lg">Optimal Solution</span>
                <p className="text-xs text-interview-easy/70">Efficient and recommended approach</p>
              </div>
              <Badge className="ml-auto bg-interview-easy/20 text-interview-easy border-interview-easy">Recommended</Badge>
            </div>
            <div className="p-4">
              {diagrams.optimal && (
                <div className="mb-4 p-3 bg-background/50 rounded-lg border border-interview-easy/20">
                  <div className="flex items-center gap-2 mb-2">
                    <ImageIcon className="h-4 w-4 text-interview-easy" />
                    <span className="text-sm font-semibold text-card-foreground">Visual Explanation</span>
                  </div>
                  <img 
                    src={diagrams.optimal} 
                    alt="Optimal approach visualization" 
                    className="w-full max-w-xl mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}
              <div className="text-card-foreground whitespace-pre-line text-sm leading-relaxed">
                {cleanContent}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // WHY OPTIMAL IS BETTER (NEW)
    if (section.startsWith("**Why Optimal is Better:**") || section.startsWith("**💡 Why Optimal is Better:**")) {
      const cleanContent = section.replace(/\*\*💡?\s*Why Optimal is Better:\*\*/, "").trim();
      return (
        <div key={index} className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 p-4 rounded-xl mb-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-primary/20">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <span className="font-bold text-primary">Why Optimal is Better</span>
          </div>
          <div className="text-card-foreground text-sm leading-relaxed">{cleanContent}</div>
        </div>
      );
    }
    
    // Detailed Explanation
    if (section.startsWith("**Detailed Explanation:**")) {
      return (
        <div key={index} className="bg-card border border-border p-4 rounded-lg mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <FileCode2 className="h-5 w-5 text-primary" />
            <span className="font-bold text-card-foreground">Detailed Explanation</span>
          </div>
          <div className="text-card-foreground whitespace-pre-line text-sm leading-relaxed">
            {section.replace("**Detailed Explanation:**", "").trim()}
          </div>
        </div>
      );
    }
    
    // Trace
    if (section.startsWith("**Trace for")) {
      return (
        <div key={index} className="bg-complexity-time/10 border-l-4 border-complexity-time p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Binary className="h-5 w-5 text-complexity-time" />
            <span className="font-bold text-complexity-time">Algorithm Trace</span>
          </div>
          <pre className="bg-code-bg text-primary-foreground p-3 rounded-lg text-xs overflow-x-auto">
            {section.split("```")[1] || section.replace(/\*\*Trace for.*?\*\*:?/, "").trim()}
          </pre>
        </div>
      );
    }
    
    // Multiple Approaches
    if (section.startsWith("**Multiple Approaches:**")) {
      return (
        <div key={index} className="bg-card border-2 border-dashed border-primary/30 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-3">
            <GitBranch className="h-5 w-5 text-primary" />
            <span className="font-bold text-card-foreground">Multiple Approaches</span>
          </div>
          <div className="space-y-2">
            {section.replace("**Multiple Approaches:**", "").trim().split(/\d+\.\s+/).filter(Boolean).map((approach, i) => {
              const isRecommended = approach.toLowerCase().includes("recommended");
              const isBruteForce = approach.toLowerCase().includes("brute force");
              return (
                <div 
                  key={i} 
                  className={`p-3 rounded-lg ${
                    isRecommended 
                      ? "bg-interview-easy-bg border border-interview-easy" 
                      : isBruteForce 
                        ? "bg-destructive/10 border border-destructive/30"
                        : "bg-muted/30"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <ChevronRight className={`h-4 w-4 mt-0.5 ${
                      isRecommended 
                        ? "text-interview-easy" 
                        : isBruteForce 
                          ? "text-destructive"
                          : "text-muted-foreground"
                    }`} />
                    <div className="text-sm">
                      {isRecommended && <Badge className="bg-interview-easy text-primary-foreground mb-1">Recommended</Badge>}
                      {isBruteForce && <Badge className="bg-destructive/20 text-destructive border-destructive mb-1">Brute Force</Badge>}
                      <p className="text-card-foreground">{approach.replace(/\(Recommended\)/i, "").trim()}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    
    // Time Complexity
    if (section.startsWith("**Time Complexity:**")) {
      return (
        <div key={index} className="inline-flex items-center gap-2 bg-complexity-time/15 px-4 py-2 rounded-full mr-2 mb-2">
          <Clock className="h-4 w-4 text-complexity-time" />
          <span className="text-sm font-semibold text-complexity-time">Time: {section.replace("**Time Complexity:**", "").trim()}</span>
        </div>
      );
    }
    
    // Space Complexity
    if (section.startsWith("**Space Complexity:**")) {
      return (
        <div key={index} className="inline-flex items-center gap-2 bg-complexity-space/15 px-4 py-2 rounded-full mb-4">
          <Database className="h-4 w-4 text-complexity-space" />
          <span className="text-sm font-semibold text-complexity-space">Space: {section.replace("**Space Complexity:**", "").trim()}</span>
        </div>
      );
    }
    
    // Edge Cases
    if (section.startsWith("**Edge Cases:**")) {
      return (
        <div key={index} className="bg-destructive/10 border-l-4 border-destructive p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <span className="font-bold text-destructive">Edge Cases to Consider</span>
          </div>
          <ul className="list-disc list-inside text-sm text-card-foreground space-y-1">
            {section.replace("**Edge Cases:**", "").trim().split("\n").filter(Boolean).map((edge, i) => (
              <li key={i}>{edge.replace(/^-\s*/, "")}</li>
            ))}
          </ul>
        </div>
      );
    }
    
    // Test Cases
    if (section.startsWith("**Test Cases:**")) {
      return (
        <div key={index} className="bg-secondary/10 border border-secondary/30 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-5 w-5 text-secondary" />
            <span className="font-bold text-secondary">Test Cases</span>
          </div>
          <pre className="bg-code-bg text-primary-foreground p-3 rounded-lg text-xs overflow-x-auto">
            {section.replace("**Test Cases:**", "").trim().replace(/```/g, "")}
          </pre>
        </div>
      );
    }
    
    // Interview Tips
    if (section.startsWith("**Interview Tips:**")) {
      return (
        <div key={index} className="bg-tip-bg border-l-4 border-tip-border p-4 rounded-r-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="h-5 w-5 text-tip-border" />
            <span className="font-bold text-tip-border">Interview Tips</span>
          </div>
          <ul className="text-sm text-card-foreground space-y-2">
            {section.replace("**Interview Tips:**", "").trim().split("\n").filter(Boolean).map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-tip-border">•</span>
                <span>{tip.replace(/^-\s*/, "")}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    // Brute Force Code (NEW)
    if (section.startsWith("**Brute Force Code:**")) {
      return (
        <div key={index} className="mb-4">
          <div className="bg-destructive/10 p-3 rounded-t-xl flex items-center gap-2 border border-destructive/30 border-b-0">
            <Snail className="h-4 w-4 text-destructive" />
            <span className="text-sm font-semibold text-destructive">Brute Force Implementation</span>
            <Badge className="ml-auto bg-destructive/20 text-destructive text-xs">O(n²)</Badge>
          </div>
          <pre className="bg-code-bg p-4 rounded-b-xl overflow-x-auto border border-t-0 border-border">
            <code className="text-xs text-primary-foreground font-mono leading-relaxed">
              {section.replace("**Brute Force Code:**", "").trim().replace(/```java|```/g, "")}
            </code>
          </pre>
        </div>
      );
    }

    // Optimal Code (NEW)
    if (section.startsWith("**Optimal Code:**")) {
      return (
        <div key={index} className="mb-4">
          <div className="bg-interview-easy/10 p-3 rounded-t-xl flex items-center gap-2 border border-interview-easy/30 border-b-0">
            <Rocket className="h-4 w-4 text-interview-easy" />
            <span className="text-sm font-semibold text-interview-easy">Optimal Implementation</span>
            <Badge className="ml-auto bg-interview-easy/20 text-interview-easy text-xs">Recommended</Badge>
          </div>
          <pre className="bg-code-bg p-4 rounded-b-xl overflow-x-auto border border-t-0 border-border">
            <code className="text-xs text-primary-foreground font-mono leading-relaxed">
              {section.replace("**Optimal Code:**", "").trim().replace(/```java|```/g, "")}
            </code>
          </pre>
        </div>
      );
    }
    
    // Default paragraph
    if (section.trim()) {
      return (
        <p key={index} className="text-muted-foreground mb-3 leading-relaxed">
          {section}
        </p>
      );
    }
    
    return null;
  });
};

export const InterviewContentModal = ({ open, onOpenChange, title, content, topicId }: InterviewContentModalProps) => {
  const { toggleSectionComplete, isSectionComplete } = useProgress();
  const { user } = useAuth();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-primary/70">
              <Code className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{content.overview}</p>
            </div>
          </div>
        </DialogHeader>
        
        <Tabs defaultValue="learn" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="learn" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="h-4 w-4" />
              Learn Problems
            </TabsTrigger>
            <TabsTrigger value="practice" className="gap-2 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <Code className="h-4 w-4" />
              Practice More
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="learn">
            <ScrollArea className="h-[65vh] pr-4">
              <div className="space-y-6">
                {content.sections.map((section, index) => {
                  const sectionId = `section-${index}`;
                  const isComplete = isSectionComplete(topicId, sectionId);
                  const sectionType = getSectionType(section.title);
                  const difficulty = getDifficultyStyle(section.title);
                  const diagrams = getDiagramForSection(section.title);

                  // Category header (## Arrays & Strings)
                  if (sectionType === "category") {
                    return (
                      <div key={index} className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl" />
                        <div className="relative bg-gradient-to-r from-primary to-secondary p-4 rounded-xl">
                          <div className="flex items-center gap-3">
                            <Layers className="h-6 w-6 text-primary-foreground" />
                            <h2 className="text-xl font-bold text-primary-foreground">
                              {section.title.replace("##", "").trim()}
                            </h2>
                          </div>
                          <p className="text-primary-foreground/80 mt-2 text-sm">{section.content}</p>
                          {section.keyPoints && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {section.keyPoints.map((point, i) => (
                                <Badge key={i} variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-0">
                                  {point}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  // Main header (# Interview Questions)
                  if (sectionType === "main") {
                    return (
                      <Card key={index} className="p-6 bg-gradient-to-br from-card to-muted/30 border-2 border-primary/20">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <BookOpen className="h-8 w-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h2 className="text-2xl font-bold text-card-foreground mb-3">
                              {section.title.replace("#", "").trim()}
                            </h2>
                            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">
                              {section.content}
                            </div>
                            {section.keyPoints && (
                              <div className="mt-4 grid grid-cols-2 gap-2">
                                {section.keyPoints.map((point, i) => (
                                  <div key={i} className="flex items-center gap-2 text-sm text-card-foreground">
                                    <CheckCircle2 className="h-4 w-4 text-interview-easy" />
                                    {point}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    );
                  }

                  // Question card
                  return (
                    <Card 
                      key={index} 
                      className={`overflow-hidden transition-all duration-300 ${
                        isComplete 
                          ? "border-interview-easy bg-interview-easy-bg/30" 
                          : difficulty 
                            ? `border-l-4 ${difficulty.border}` 
                            : "border-l-4 border-primary"
                      }`}
                    >
                      {/* Question Header */}
                      <div className={`p-4 ${difficulty ? difficulty.bg : "bg-primary/5"} border-b border-border/50`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => toggleSectionComplete(topicId, sectionId)}
                              className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full"
                              title={user ? (isComplete ? "Mark as incomplete" : "Mark as complete") : "Sign in to track progress"}
                            >
                              {isComplete ? (
                                <CheckCircle2 className="h-7 w-7 text-interview-easy" />
                              ) : (
                                <Circle className="h-7 w-7 text-muted-foreground hover:text-primary transition-colors" />
                              )}
                            </button>
                            <h3 className={`text-lg font-bold ${isComplete ? "text-interview-easy" : difficulty ? difficulty.text : "text-card-foreground"}`}>
                              {section.title.replace(/\(Easy\)|\(Medium\)|\(Hard\)|\(Easy → Medium\)/gi, "").trim()}
                            </h3>
                          </div>
                          {difficulty && (
                            <Badge className={`${difficulty.bg} ${difficulty.text} border ${difficulty.border}`}>
                              {difficulty.label}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      {/* Question Content */}
                      <div className="p-6">
                        {/* Visual Overview Diagram */}
                        {diagrams.overview && (
                          <div className="mb-6 p-4 bg-muted/30 rounded-xl border border-border">
                            <div className="flex items-center gap-2 mb-3">
                              <Layers className="h-5 w-5 text-primary" />
                              <span className="font-semibold text-card-foreground">Problem Overview</span>
                            </div>
                            <img 
                              src={diagrams.overview} 
                              alt="Problem visualization" 
                              className="w-full max-w-2xl mx-auto rounded-lg shadow-md"
                            />
                          </div>
                        )}
                        
                        {/* Parsed Content with Colors */}
                        <div className="space-y-1">
                          {parseContent(section.content, diagrams)}
                        </div>
                        
                        {/* Key Points */}
                        {section.keyPoints && (
                          <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20">
                            <div className="flex items-center gap-2 mb-3">
                              <Target className="h-5 w-5 text-primary" />
                              <span className="font-bold text-card-foreground">Key Takeaways</span>
                            </div>
                            <div className="grid gap-2">
                              {section.keyPoints.map((point, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm">
                                  <CheckCircle2 className="h-4 w-4 text-interview-easy mt-0.5 flex-shrink-0" />
                                  <span className="text-card-foreground">{point}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Code Example */}
                        {section.codeExample && (
                          <div className="mt-6">
                            <div className="bg-code-header p-3 rounded-t-xl flex items-center gap-2">
                              <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                                <div className="w-3 h-3 rounded-full bg-interview-medium" />
                                <div className="w-3 h-3 rounded-full bg-interview-easy" />
                              </div>
                              <span className="text-sm text-primary-foreground/80 ml-2">Solution.java</span>
                            </div>
                            <pre className="bg-code-bg p-4 rounded-b-xl overflow-x-auto">
                              <code className="text-xs text-primary-foreground font-mono leading-relaxed">
                                {section.codeExample}
                              </code>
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
            <ScrollArea className="h-[65vh] pr-4">
              {content.practiceProblems && content.practiceProblems.length > 0 ? (
                <div className="space-y-4">
                  {content.practiceProblems.map((problem, index) => {
                    const difficultyColors = {
                      Easy: { bg: "bg-interview-easy-bg", text: "text-interview-easy", border: "border-interview-easy" },
                      Medium: { bg: "bg-interview-medium-bg", text: "text-interview-medium", border: "border-interview-medium" },
                      Hard: { bg: "bg-interview-hard-bg", text: "text-interview-hard", border: "border-interview-hard" },
                    };
                    const colors = difficultyColors[problem.difficulty as keyof typeof difficultyColors] || difficultyColors.Easy;
                    
                    return (
                      <Card 
                        key={index} 
                        className={`p-6 hover:shadow-lg transition-all duration-300 border-l-4 ${colors.border}`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${colors.bg}`}>
                              <Code className={`h-5 w-5 ${colors.text}`} />
                            </div>
                            <h4 className="text-lg font-semibold text-card-foreground">{problem.title}</h4>
                          </div>
                          <Badge className={`${colors.bg} ${colors.text} border ${colors.border}`}>
                            {problem.difficulty}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-4">{problem.description}</p>
                        <div className={`p-3 rounded-lg ${colors.bg} flex items-center gap-2`}>
                          <Lightbulb className={`h-4 w-4 ${colors.text}`} />
                          <span className={`text-sm ${colors.text}`}>
                            Try implementing this problem yourself to solidify your understanding
                          </span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                    <Code className="h-12 w-12 text-primary" />
                  </div>
                  <p className="text-lg font-semibold text-card-foreground">Practice problems coming soon!</p>
                  <p className="text-sm mt-2 text-muted-foreground">Apply these concepts in your own projects</p>
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
