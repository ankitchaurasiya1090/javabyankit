import { useState } from "react";
import { TopicCard } from "./TopicCard";
import { ContentModal } from "./ContentModal";
import { InterviewContentModal } from "./InterviewContentModal";
import { SpringContentModal } from "./SpringContentModal";
import { CoreJavaContentModal } from "./CoreJavaContentModal";
import { DatabaseContentModal } from "./DatabaseContentModal";
import { ThemedContentModal } from "./ThemedContentModal";
import { oopDesignTheme, gitTheme, systemDesignTheme, securityTheme, multithreadingTheme, microservicesTheme } from "./topicThemes";
import { courseContent } from "@/data/courseContent";
import { interviewQuestionsContent } from "@/data/interviewQuestions";
import { springContent } from "@/data/springContent";
import { useProgress } from "@/hooks/useProgress";
import { 
  Code2, 
  Database, 
  GitBranch, 
  Layers, 
  Lock, 
  Network, 
  Puzzle, 
  Server, 
  Settings, 
  Zap,
  FileQuestion
} from "lucide-react";

// Merge all content modules
const allContent = {
  ...courseContent,
  "interview-questions": interviewQuestionsContent,
  "spring": springContent
};

const topics = [
  {
    id: "core-java",
    icon: Code2,
    title: "Core Java Fundamentals",
    description: "Master Java basics, OOP concepts, collections, exception handling, and core APIs.",
    difficulty: "Beginner" as const,
    color: "bg-blue-500"
  },
  {
    id: "dsa",
    icon: Puzzle,
    title: "Data Structures & Algorithms",
    description: "Essential DS&A for coding interviews - arrays, trees, graphs, dynamic programming, and more.",
    difficulty: "Intermediate" as const,
    color: "bg-purple-500"
  },
  {
    id: "interview-questions",
    icon: FileQuestion,
    title: "Interview Questions (Top 40)",
    description: "Master the 40 most frequently asked coding interview questions with detailed solutions and explanations.",
    difficulty: "Intermediate" as const,
    color: "bg-emerald-500"
  },
  {
    id: "oop-design",
    icon: Layers,
    title: "Object-Oriented Design",
    description: "SOLID principles, design patterns, clean code, and building maintainable systems.",
    difficulty: "Intermediate" as const,
    color: "bg-green-500"
  },
  {
    id: "multithreading",
    icon: Zap,
    title: "Multithreading & Concurrency",
    description: "Thread management, synchronization, concurrent collections, and parallel programming.",
    difficulty: "Advanced" as const,
    color: "bg-red-500"
  },
  {
    id: "spring",
    icon: Server,
    title: "Spring Framework & Boot",
    description: "Build enterprise applications with Spring Boot, Spring MVC, Spring Data, and more.",
    difficulty: "Intermediate" as const,
    color: "bg-cyan-500"
  },
  {
    id: "microservices",
    icon: Network,
    title: "Microservices Architecture",
    description: "Design and implement scalable microservices with Spring Cloud, service discovery, and more.",
    difficulty: "Advanced" as const,
    color: "bg-indigo-500"
  },
  {
    id: "database",
    icon: Database,
    title: "Database & SQL",
    description: "Master SQL, database design, indexing, transactions, and NoSQL databases.",
    difficulty: "Intermediate" as const,
    color: "bg-orange-500"
  },
  {
    id: "system-design",
    icon: Settings,
    title: "System Design",
    description: "Design scalable systems, understand trade-offs, load balancing, caching, and distributed systems.",
    difficulty: "Advanced" as const,
    color: "bg-pink-500"
  },
  {
    id: "git",
    icon: GitBranch,
    title: "Version Control & Git",
    description: "Master Git workflows, branching strategies, and collaborative development.",
    difficulty: "Beginner" as const,
    color: "bg-amber-500"
  },
  {
    id: "security",
    icon: Lock,
    title: "Security Best Practices",
    description: "Implement authentication, authorization, OWASP principles, and secure coding practices.",
    difficulty: "Advanced" as const,
    color: "bg-teal-500"
  },
];

// Map topic IDs to themed modals
const themedTopics: Record<string, typeof oopDesignTheme> = {
  "oop-design": oopDesignTheme,
  "git": gitTheme,
  "system-design": systemDesignTheme,
  "security": securityTheme,
  "multithreading": multithreadingTheme,
  "microservices": microservicesTheme,
};

export const Curriculum = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { getTopicProgress } = useProgress();

  const handleTopicClick = (topicId: string) => {
    setSelectedTopic(topicId);
    setModalOpen(true);
  };

  const currentContent = selectedTopic ? allContent[selectedTopic] : null;
  const currentTopic = topics.find(t => t.id === selectedTopic);
  const isInterviewQuestions = selectedTopic === "interview-questions";
  const isSpring = selectedTopic === "spring";
  const isCoreJava = selectedTopic === "core-java";
  const isDatabase = selectedTopic === "database";
  const themedModal = selectedTopic ? themedTopics[selectedTopic] : null;

  const renderModal = () => {
    if (!currentContent || !currentTopic) return null;

    if (isCoreJava) {
      return <CoreJavaContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    }
    if (isDatabase) {
      return <DatabaseContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    }
    if (isInterviewQuestions) {
      return <InterviewContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    }
    if (isSpring) {
      return <SpringContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    }
    if (themedModal) {
      return <ThemedContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} theme={themedModal} />;
    }
    return <ContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
  };

  return (
    <section id="curriculum" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Complete SDE Curriculum
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to master Java and crack top SDE interviews. All content embedded - no redirects!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => {
            const topicSections = allContent[topic.id]?.sections.length || 0;
            const progress = getTopicProgress(topic.id, topicSections);
            
            return (
              <TopicCard 
                key={topic.id} 
                {...topic} 
                sections={topicSections}
                progress={progress}
                onLearnClick={() => handleTopicClick(topic.id)}
              />
            );
          })}
        </div>
      </div>

      {renderModal()}
    </section>
  );
};
