import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TopicCard } from "./TopicCard";
import { ContentModal } from "./ContentModal";
import { InterviewContentModal } from "./InterviewContentModal";
import { SpringContentModal } from "./SpringContentModal";
import { CoreJavaContentModal } from "./CoreJavaContentModal";
import { DatabaseContentModal } from "./DatabaseContentModal";
import { ThemedContentModal } from "./ThemedContentModal";
import { DsaContentModal } from "./DsaContentModal";
import { oopDesignTheme, gitTheme, systemDesignTheme, securityTheme, multithreadingTheme, microservicesTheme, coreCsTheme } from "./topicThemes";
import { courseContent } from "@/data/courseContent";
import { interviewQuestionsContent } from "@/data/interviewQuestions";
import { springContent } from "@/data/springContent";
import { useProgress } from "@/hooks/useProgress";
import { GraduationCap } from "lucide-react";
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
  FileQuestion,
  Brain,
  BookOpenCheck,
} from "lucide-react";

const allContent = {
  ...courseContent,
  "interview-questions": interviewQuestionsContent,
  spring: springContent,
};

const topics = [
  { id: "core-java", icon: Code2, title: "Core Java Fundamentals", description: "Master Java basics, OOP concepts, collections, exception handling, and core APIs.", difficulty: "Beginner" as const, color: "bg-blue-500" },
  { id: "dsa", icon: Puzzle, title: "Data Structures & Algorithms", description: "Essential DS&A for coding interviews - arrays, trees, graphs, dynamic programming, and more.", difficulty: "Intermediate" as const, color: "bg-purple-500" },
  { id: "core-cs", icon: BookOpenCheck, title: "Core CS Subjects (GATE & PSU)", description: "Rapid GATE/PSU prep — OS, DBMS, CN, TOC, COA, Compiler, Discrete Math with formulas & worked examples.", difficulty: "Intermediate" as const, color: "bg-fuchsia-500" },
  { id: "interview-questions", icon: FileQuestion, title: "Interview Questions (Top 40)", description: "Master the 40 most frequently asked coding interview questions with detailed solutions.", difficulty: "Intermediate" as const, color: "bg-emerald-500" },
  { id: "oop-design", icon: Layers, title: "Object-Oriented Design", description: "SOLID principles, design patterns, clean code, and building maintainable systems.", difficulty: "Intermediate" as const, color: "bg-green-500" },
  { id: "multithreading", icon: Zap, title: "Multithreading & Concurrency", description: "Thread management, synchronization, concurrent collections, and parallel programming.", difficulty: "Advanced" as const, color: "bg-red-500" },
  { id: "spring", icon: Server, title: "Spring Framework & Boot", description: "Build enterprise applications with Spring Boot, Spring MVC, Spring Data, and more.", difficulty: "Intermediate" as const, color: "bg-cyan-500" },
  { id: "microservices", icon: Network, title: "Microservices Architecture", description: "Design and implement scalable microservices with Spring Cloud, service discovery, and more.", difficulty: "Advanced" as const, color: "bg-indigo-500" },
  { id: "database", icon: Database, title: "Database & SQL", description: "Master SQL, database design, indexing, transactions, and NoSQL databases.", difficulty: "Intermediate" as const, color: "bg-orange-500" },
  { id: "system-design", icon: Settings, title: "System Design", description: "Design scalable systems, understand trade-offs, load balancing, caching, and distributed systems.", difficulty: "Advanced" as const, color: "bg-pink-500" },
  { id: "git", icon: GitBranch, title: "Version Control & Git", description: "Master Git workflows, branching strategies, and collaborative development.", difficulty: "Beginner" as const, color: "bg-amber-500" },
  { id: "security", icon: Lock, title: "Security Best Practices", description: "Implement authentication, authorization, OWASP principles, and secure coding practices.", difficulty: "Advanced" as const, color: "bg-teal-500" },
  { id: "ai-ml-java", icon: Brain, title: "AI & ML with Java", description: "Spring AI, LangChain4j, DJL deep learning — build production AI-powered Java applications.", difficulty: "Advanced" as const, color: "bg-violet-500" },
];

const themedTopics: Record<string, typeof oopDesignTheme> = {
  "oop-design": oopDesignTheme,
  git: gitTheme,
  "system-design": systemDesignTheme,
  security: securityTheme,
  multithreading: multithreadingTheme,
  microservices: microservicesTheme,
  "core-cs": coreCsTheme,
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
  const currentTopic = topics.find((t) => t.id === selectedTopic);
  const isInterviewQuestions = selectedTopic === "interview-questions";
  const isSpring = selectedTopic === "spring";
  const isCoreJava = selectedTopic === "core-java";
  const isDatabase = selectedTopic === "database";
  const isDsa = selectedTopic === "dsa";
  const themedModal = selectedTopic ? themedTopics[selectedTopic] : null;

  const renderModal = () => {
    if (!currentContent || !currentTopic) return null;
    if (isDsa) return <DsaContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    if (isCoreJava) return <CoreJavaContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    if (isDatabase) return <DatabaseContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    if (isInterviewQuestions) return <InterviewContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    if (isSpring) return <SpringContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
    if (themedModal) return <ThemedContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} theme={themedModal} />;
    return <ContentModal open={modalOpen} onOpenChange={setModalOpen} title={currentTopic.title} content={currentContent} topicId={currentTopic.id} />;
  };

  return (
    <section
      id="curriculum"
      className="relative py-24 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a2e 0%, #030014 50%, #0f172a 100%)",
      }}
    >
      {/* Background orbs */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #4ade80, transparent 70%)", filter: "blur(100px)" }} />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(74,222,128,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          className="text-center mb-20 space-y-6"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2"
            style={{
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            <GraduationCap className="h-4 w-4" style={{ color: "#a78bfa" }} />
            <span className="text-sm font-mono" style={{ color: "#a78bfa" }}>
              🎓 Complete Curriculum
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold" style={{ color: "#e2e8f0" }}>
            Master the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #ec4899, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SDE Curriculum
            </span>
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-mono" style={{ color: "rgba(148, 163, 184, 0.8)" }}>
            Everything you need to crack top SDE interviews. All content embedded — no redirects!
          </p>

          {/* Stats bar */}
          <motion.div
            className="flex items-center justify-center gap-8 pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {[
              { num: topics.length, label: "Topics" },
              { num: "100+", label: "Sections" },
              { num: "∞", label: "Practice" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold font-mono" style={{ color: "#4ade80" }}>{s.num}</div>
                <div className="text-xs font-mono" style={{ color: "rgba(148,163,184,0.6)" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
        {/* GATE / PSU practice CTA (Coal India PYQ available inside) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link
            to="/practice/core-cs"
            className="group relative block overflow-hidden rounded-2xl border border-fuchsia-400/30 hover:border-fuchsia-400/60 transition-colors"
            style={{
              background:
                "linear-gradient(135deg, rgba(217,70,239,0.15), rgba(139,92,246,0.12) 50%, rgba(236,72,153,0.1))",
            }}
          >
            <div className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(40% 60% at 10% 20%, rgba(217,70,239,.4), transparent 70%), radial-gradient(40% 60% at 90% 80%, rgba(139,92,246,.3), transparent 70%)",
              }}
            />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-fuchsia-500/30 border border-fuchsia-300/40 text-fuchsia-100 text-[10px] font-bold uppercase tracking-widest mb-2">
                  New · Practice
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  500+ MCQs for GATE & PSU
                </h3>
                <p className="text-white/70 text-sm mt-1 max-w-xl">
                  Concept & numerical questions across OS, DBMS, CN, TOC, COA, Compilers, Digital Logic, Algorithms, Discrete Math, Aptitude — with hidden solutions you can reveal after attempting. Coal India MT previous-year papers available inside.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-fuchsia-700 text-sm font-bold group-hover:bg-fuchsia-100 transition-colors whitespace-nowrap">
                Start practicing →
              </span>
            </div>
          </Link>
        </motion.div>


        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {topics.map((topic) => {
            const topicSections = allContent[topic.id]?.sections.length || 0;
            const progress = getTopicProgress(topic.id, topicSections);

            return (
              <motion.div
                key={topic.id}
                variants={{
                  hidden: { y: 40, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
                }}
              >
                <TopicCard
                  {...topic}
                  sections={topicSections}
                  progress={progress}
                  onLearnClick={() => handleTopicClick(topic.id)}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {renderModal()}
    </section>
  );
};
