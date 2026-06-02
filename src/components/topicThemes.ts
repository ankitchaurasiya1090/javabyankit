import { Layers, Box, Zap, Shield, GitBranch, Network, Settings, Lock, Server, Cpu, FileCode, Database, Globe, Cloud, Cog, Bug, Eye, Key, Workflow, Terminal, BookOpen, Target } from "lucide-react";
import type { ThemeConfig } from "./ThemedContentModal";

// Import diagrams
import solidPrinciples from "@/assets/diagrams/solid-principles.png";
import designPatterns from "@/assets/diagrams/design-patterns.png";
import gitBranching from "@/assets/diagrams/git-branching.png";
import gitWorkflow from "@/assets/diagrams/git-workflow.png";
import systemArchitecture from "@/assets/diagrams/system-architecture.png";
import capTheorem from "@/assets/diagrams/cap-theorem.png";
import owaspTop10 from "@/assets/diagrams/owasp-top10.png";
import jwtAuthFlow from "@/assets/diagrams/jwt-auth-flow.png";
import threadLifecycle from "@/assets/diagrams/thread-lifecycle.png";
import threadPool from "@/assets/diagrams/thread-pool.png";
import microservicesArch from "@/assets/diagrams/microservices-architecture.png";
import circuitBreaker from "@/assets/diagrams/circuit-breaker.png";

// ========== OOP DESIGN (Green/Emerald) ==========
export const oopDesignTheme: ThemeConfig = {
  icon: Layers,
  gradientFrom: "from-green-500",
  gradientTo: "to-emerald-600",
  titleGradient: "from-green-400 via-emerald-400 to-teal-400",
  tabBg: "bg-gradient-to-r from-green-500/10 to-emerald-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white",
  accentColor: "bg-green-500/20",
  accentText: "text-green-400",
  borderColor: "border-green-500/30",
  codeLabel: "Java Code",
  practiceHint: "Try implementing this design pattern in your Java IDE",
  diagramLabel: "Design Diagram",
  sectionStyles: [
    { border: "border-l-green-500", gradient: "from-green-500/10 to-transparent", badge: "bg-green-500/20 text-green-400", icon: Layers },
    { border: "border-l-emerald-500", gradient: "from-emerald-500/10 to-transparent", badge: "bg-emerald-500/20 text-emerald-400", icon: Box },
    { border: "border-l-teal-500", gradient: "from-teal-500/10 to-transparent", badge: "bg-teal-500/20 text-teal-400", icon: Shield },
    { border: "border-l-lime-500", gradient: "from-lime-500/10 to-transparent", badge: "bg-lime-500/20 text-lime-400", icon: Zap },
    { border: "border-l-cyan-500", gradient: "from-cyan-500/10 to-transparent", badge: "bg-cyan-500/20 text-cyan-400", icon: Target },
    { border: "border-l-sky-500", gradient: "from-sky-500/10 to-transparent", badge: "bg-sky-500/20 text-sky-400", icon: Cog },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("solid") || t.includes("srp") || t.includes("ocp") || t.includes("lsp") || t.includes("isp") || t.includes("dip")) return "📐 SOLID";
    if (t.includes("singleton") || t.includes("factory") || t.includes("builder")) return "🏭 Creational";
    if (t.includes("observer") || t.includes("strategy")) return "🎭 Behavioral";
    if (t.includes("adapter") || t.includes("decorator")) return "🔌 Structural";
    if (t.includes("clean")) return "✨ Clean Code";
    return "📖 Design";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("solid") || t.includes("srp") || t.includes("single responsibility")) return solidPrinciples;
    if (t.includes("singleton") || t.includes("factory") || t.includes("builder") || t.includes("observer") || t.includes("strategy") || t.includes("adapter") || t.includes("decorator")) return designPatterns;
    return null;
  },
};

// ========== GIT (Orange/Amber) ==========
export const gitTheme: ThemeConfig = {
  icon: GitBranch,
  gradientFrom: "from-orange-500",
  gradientTo: "to-amber-600",
  titleGradient: "from-orange-400 via-amber-400 to-yellow-400",
  tabBg: "bg-gradient-to-r from-orange-500/10 to-amber-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-600 data-[state=active]:text-white",
  accentColor: "bg-orange-500/20",
  accentText: "text-orange-400",
  borderColor: "border-orange-500/30",
  codeLabel: "Git Commands",
  practiceHint: "Practice these Git commands in your terminal",
  diagramLabel: "Git Diagram",
  sectionStyles: [
    { border: "border-l-orange-500", gradient: "from-orange-500/10 to-transparent", badge: "bg-orange-500/20 text-orange-400", icon: GitBranch },
    { border: "border-l-amber-500", gradient: "from-amber-500/10 to-transparent", badge: "bg-amber-500/20 text-amber-400", icon: Terminal },
    { border: "border-l-yellow-500", gradient: "from-yellow-500/10 to-transparent", badge: "bg-yellow-500/20 text-yellow-400", icon: Workflow },
    { border: "border-l-red-400", gradient: "from-red-400/10 to-transparent", badge: "bg-red-400/20 text-red-400", icon: Network },
    { border: "border-l-rose-500", gradient: "from-rose-500/10 to-transparent", badge: "bg-rose-500/20 text-rose-400", icon: Globe },
    { border: "border-l-pink-500", gradient: "from-pink-500/10 to-transparent", badge: "bg-pink-500/20 text-pink-400", icon: Cog },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("introduction") || t.includes("version control")) return "🌱 Basics";
    if (t.includes("essential") || t.includes("command")) return "⌨️ Commands";
    if (t.includes("branch") && t.includes("merg")) return "🌿 Branching";
    if (t.includes("remote") || t.includes("collaboration")) return "🌐 Remote";
    if (t.includes("strateg")) return "📋 Strategy";
    if (t.includes("advanced")) return "🚀 Advanced";
    return "📖 Git";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("introduction") || t.includes("essential") || t.includes("command")) return gitWorkflow;
    if (t.includes("branch") || t.includes("strateg")) return gitBranching;
    return null;
  },
};

// ========== SYSTEM DESIGN (Cyan/Sky) ==========
export const systemDesignTheme: ThemeConfig = {
  icon: Settings,
  gradientFrom: "from-cyan-500",
  gradientTo: "to-sky-600",
  titleGradient: "from-cyan-400 via-sky-400 to-blue-400",
  tabBg: "bg-gradient-to-r from-cyan-500/10 to-sky-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-sky-600 data-[state=active]:text-white",
  accentColor: "bg-cyan-500/20",
  accentText: "text-cyan-400",
  borderColor: "border-cyan-500/30",
  codeLabel: "Implementation",
  practiceHint: "Design this system on a whiteboard first, then implement",
  diagramLabel: "Architecture Diagram",
  sectionStyles: [
    { border: "border-l-cyan-500", gradient: "from-cyan-500/10 to-transparent", badge: "bg-cyan-500/20 text-cyan-400", icon: Settings },
    { border: "border-l-sky-500", gradient: "from-sky-500/10 to-transparent", badge: "bg-sky-500/20 text-sky-400", icon: Cloud },
    { border: "border-l-blue-500", gradient: "from-blue-500/10 to-transparent", badge: "bg-blue-500/20 text-blue-400", icon: Database },
    { border: "border-l-teal-500", gradient: "from-teal-500/10 to-transparent", badge: "bg-teal-500/20 text-teal-400", icon: Globe },
    { border: "border-l-indigo-500", gradient: "from-indigo-500/10 to-transparent", badge: "bg-indigo-500/20 text-indigo-400", icon: Server },
    { border: "border-l-violet-500", gradient: "from-violet-500/10 to-transparent", badge: "bg-violet-500/20 text-violet-400", icon: Network },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("scal")) return "📈 Scalability";
    if (t.includes("cap")) return "🔺 Theorem";
    if (t.includes("load")) return "⚖️ Load Balancing";
    if (t.includes("cach")) return "⚡ Caching";
    if (t.includes("shard") || t.includes("database")) return "💾 Database";
    if (t.includes("message") || t.includes("queue")) return "📨 Messaging";
    if (t.includes("api")) return "🌐 API Design";
    if (t.includes("interview") || t.includes("problem")) return "💡 Interview";
    return "🏗️ Architecture";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("scal") || t.includes("interview") || t.includes("problem")) return systemArchitecture;
    if (t.includes("cap")) return capTheorem;
    return null;
  },
};

// ========== SECURITY (Rose/Red) ==========
export const securityTheme: ThemeConfig = {
  icon: Lock,
  gradientFrom: "from-rose-500",
  gradientTo: "to-red-600",
  titleGradient: "from-rose-400 via-red-400 to-pink-400",
  tabBg: "bg-gradient-to-r from-rose-500/10 to-red-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500 data-[state=active]:to-red-600 data-[state=active]:text-white",
  accentColor: "bg-rose-500/20",
  accentText: "text-rose-400",
  borderColor: "border-rose-500/30",
  codeLabel: "Security Code",
  practiceHint: "Implement this security measure in your Spring Boot application",
  diagramLabel: "Security Diagram",
  sectionStyles: [
    { border: "border-l-rose-500", gradient: "from-rose-500/10 to-transparent", badge: "bg-rose-500/20 text-rose-400", icon: Lock },
    { border: "border-l-red-500", gradient: "from-red-500/10 to-transparent", badge: "bg-red-500/20 text-red-400", icon: Shield },
    { border: "border-l-pink-500", gradient: "from-pink-500/10 to-transparent", badge: "bg-pink-500/20 text-pink-400", icon: Key },
    { border: "border-l-fuchsia-500", gradient: "from-fuchsia-500/10 to-transparent", badge: "bg-fuchsia-500/20 text-fuchsia-400", icon: Eye },
    { border: "border-l-orange-500", gradient: "from-orange-500/10 to-transparent", badge: "bg-orange-500/20 text-orange-400", icon: Bug },
    { border: "border-l-amber-500", gradient: "from-amber-500/10 to-transparent", badge: "bg-amber-500/20 text-amber-400", icon: FileCode },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("owasp")) return "🛡️ OWASP";
    if (t.includes("sql") || t.includes("injection")) return "💉 Injection";
    if (t.includes("auth") || t.includes("password") || t.includes("jwt")) return "🔑 Auth";
    if (t.includes("rbac") || t.includes("role") || t.includes("access")) return "👤 Access Control";
    if (t.includes("xss") || t.includes("csrf")) return "🕷️ XSS/CSRF";
    if (t.includes("encrypt")) return "🔐 Encryption";
    if (t.includes("checklist") || t.includes("best")) return "✅ Checklist";
    return "🛡️ Security";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("owasp")) return owaspTop10;
    if (t.includes("jwt") || t.includes("password") || t.includes("auth")) return jwtAuthFlow;
    return null;
  },
};

// ========== MULTITHREADING (Slate/Purple) ==========
export const multithreadingTheme: ThemeConfig = {
  icon: Zap,
  gradientFrom: "from-slate-500",
  gradientTo: "to-purple-600",
  titleGradient: "from-slate-400 via-purple-400 to-violet-400",
  tabBg: "bg-gradient-to-r from-slate-500/10 to-purple-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-500 data-[state=active]:to-purple-600 data-[state=active]:text-white",
  accentColor: "bg-purple-500/20",
  accentText: "text-purple-400",
  borderColor: "border-purple-500/30",
  codeLabel: "Java Concurrency",
  practiceHint: "Run this multithreaded code and observe the output",
  diagramLabel: "Concurrency Diagram",
  sectionStyles: [
    { border: "border-l-purple-500", gradient: "from-purple-500/10 to-transparent", badge: "bg-purple-500/20 text-purple-400", icon: Zap },
    { border: "border-l-violet-500", gradient: "from-violet-500/10 to-transparent", badge: "bg-violet-500/20 text-violet-400", icon: Cpu },
    { border: "border-l-slate-500", gradient: "from-slate-500/10 to-transparent", badge: "bg-slate-500/20 text-slate-400", icon: Cog },
    { border: "border-l-indigo-500", gradient: "from-indigo-500/10 to-transparent", badge: "bg-indigo-500/20 text-indigo-400", icon: Shield },
    { border: "border-l-fuchsia-500", gradient: "from-fuchsia-500/10 to-transparent", badge: "bg-fuchsia-500/20 text-fuchsia-400", icon: Database },
    { border: "border-l-pink-500", gradient: "from-pink-500/10 to-transparent", badge: "bg-pink-500/20 text-pink-400", icon: Workflow },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("introduction") || t.includes("creating") || t.includes("basics")) return "🧵 Basics";
    if (t.includes("lifecycle") || t.includes("state")) return "🔄 Lifecycle";
    if (t.includes("synchroniz") || t.includes("lock") || t.includes("mutex")) return "🔒 Synchronization";
    if (t.includes("executor") || t.includes("pool")) return "⚙️ Executors";
    if (t.includes("concurrent") || t.includes("collection")) return "📦 Concurrent";
    if (t.includes("completable") || t.includes("future") || t.includes("async")) return "🚀 Async";
    if (t.includes("volatile") || t.includes("atomic")) return "⚛️ Atomics";
    if (t.includes("deadlock") || t.includes("problem")) return "⚠️ Problems";
    return "⚡ Threading";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("lifecycle") || t.includes("state") || t.includes("introduction") || t.includes("creating")) return threadLifecycle;
    if (t.includes("executor") || t.includes("pool")) return threadPool;
    return null;
  },
};

// ========== MICROSERVICES (Indigo/Violet) ==========
export const microservicesTheme: ThemeConfig = {
  icon: Network,
  gradientFrom: "from-indigo-500",
  gradientTo: "to-violet-600",
  titleGradient: "from-indigo-400 via-violet-400 to-purple-400",
  tabBg: "bg-gradient-to-r from-indigo-500/10 to-violet-500/10",
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-violet-600 data-[state=active]:text-white",
  accentColor: "bg-indigo-500/20",
  accentText: "text-indigo-400",
  borderColor: "border-indigo-500/30",
  codeLabel: "Spring Cloud Code",
  practiceHint: "Build this microservice pattern with Spring Boot",
  diagramLabel: "Architecture Diagram",
  sectionStyles: [
    { border: "border-l-indigo-500", gradient: "from-indigo-500/10 to-transparent", badge: "bg-indigo-500/20 text-indigo-400", icon: Network },
    { border: "border-l-violet-500", gradient: "from-violet-500/10 to-transparent", badge: "bg-violet-500/20 text-violet-400", icon: Cloud },
    { border: "border-l-purple-500", gradient: "from-purple-500/10 to-transparent", badge: "bg-purple-500/20 text-purple-400", icon: Globe },
    { border: "border-l-blue-500", gradient: "from-blue-500/10 to-transparent", badge: "bg-blue-500/20 text-blue-400", icon: Server },
    { border: "border-l-sky-500", gradient: "from-sky-500/10 to-transparent", badge: "bg-sky-500/20 text-sky-400", icon: Shield },
    { border: "border-l-cyan-500", gradient: "from-cyan-500/10 to-transparent", badge: "bg-cyan-500/20 text-cyan-400", icon: Database },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("introduction") || t.includes("monolith")) return "🌱 Intro";
    if (t.includes("discovery") || t.includes("eureka")) return "🔍 Discovery";
    if (t.includes("gateway")) return "🚪 Gateway";
    if (t.includes("circuit") || t.includes("resilience")) return "🔌 Resilience";
    if (t.includes("config")) return "⚙️ Config";
    if (t.includes("docker") || t.includes("kubernetes") || t.includes("container")) return "🐳 Containers";
    if (t.includes("event") || t.includes("saga") || t.includes("message")) return "📨 Events";
    if (t.includes("monitor") || t.includes("observ") || t.includes("log")) return "📊 Monitoring";
    return "☁️ Microservices";
  },
  getDiagramFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("introduction") || t.includes("monolith") || t.includes("discovery") || t.includes("gateway")) return microservicesArch;
    if (t.includes("circuit") || t.includes("resilience")) return circuitBreaker;
    return null;
  },
};

// ========== CORE CS SUBJECTS (Fuchsia/Pink — GATE prep) ==========
export const coreCsTheme: ThemeConfig = {
  icon: BookOpen,
  gradientFrom: "from-fuchsia-500",
  gradientTo: "to-pink-600",
  titleGradient: "from-fuchsia-400 via-pink-400 to-rose-400",
  tabBg: "bg-gradient-to-r from-fuchsia-500/10 to-pink-500/10",
  tabActive:
    "data-[state=active]:bg-gradient-to-r data-[state=active]:from-fuchsia-500 data-[state=active]:to-pink-600 data-[state=active]:text-white",
  accentColor: "bg-fuchsia-500/20",
  accentText: "text-fuchsia-300",
  borderColor: "border-fuchsia-500/30",
  codeLabel: "Worked Example",
  practiceHint: "Solve previous-year GATE questions on this topic",
  diagramLabel: "Concept Diagram",
  sectionStyles: [
    { border: "border-l-fuchsia-500", gradient: "from-fuchsia-500/10 to-transparent", badge: "bg-fuchsia-500/20 text-fuchsia-300", icon: Cpu },
    { border: "border-l-pink-500", gradient: "from-pink-500/10 to-transparent", badge: "bg-pink-500/20 text-pink-300", icon: Database },
    { border: "border-l-rose-500", gradient: "from-rose-500/10 to-transparent", badge: "bg-rose-500/20 text-rose-300", icon: Network },
    { border: "border-l-purple-500", gradient: "from-purple-500/10 to-transparent", badge: "bg-purple-500/20 text-purple-300", icon: FileCode },
    { border: "border-l-violet-500", gradient: "from-violet-500/10 to-transparent", badge: "bg-violet-500/20 text-violet-300", icon: Cog },
    { border: "border-l-indigo-500", gradient: "from-indigo-500/10 to-transparent", badge: "bg-indigo-500/20 text-indigo-300", icon: Target },
  ],
  getCategoryFn: (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("operating")) return "🧠 OS";
    if (t.includes("dbms") || t.includes("database")) return "🗄️ DBMS";
    if (t.includes("network")) return "🌐 CN";
    if (t.includes("theory of computation") || t.includes("automata")) return "🔬 TOC";
    if (t.includes("organisation") || t.includes("architecture") || t.includes("coa")) return "💻 COA";
    if (t.includes("compiler")) return "⚙️ Compiler";
    if (t.includes("discrete")) return "➗ Discrete";
    if (t.includes("engineering math") || t.includes("mathematics")) return "📐 Math";
    if (t.includes("strategy") || t.includes("plan")) return "🎯 Strategy";
    return "📖 GATE";
  },
  getDiagramFn: () => null,
};
