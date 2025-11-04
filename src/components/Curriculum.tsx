import { TopicCard } from "./TopicCard";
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
  Zap 
} from "lucide-react";

const topics = [
  {
    icon: Code2,
    title: "Core Java Fundamentals",
    description: "Master Java basics, OOP concepts, collections, exception handling, and core APIs.",
    difficulty: "Beginner" as const,
    color: "bg-blue-500",
    resources: [
      { title: "Oracle Java Tutorial", url: "https://docs.oracle.com/javase/tutorial/", type: "article" as const },
      { title: "Java Programming MOOC", url: "https://java-programming.mooc.fi/", type: "course" as const },
      { title: "Effective Java Book", url: "https://www.oreilly.com/library/view/effective-java/9780134686097/", type: "article" as const },
    ]
  },
  {
    icon: Puzzle,
    title: "Data Structures & Algorithms",
    description: "Essential DS&A for coding interviews - arrays, trees, graphs, dynamic programming, and more.",
    difficulty: "Intermediate" as const,
    color: "bg-purple-500",
    resources: [
      { title: "LeetCode Java Track", url: "https://leetcode.com/problemset/all/?difficulty=EASY&page=1&topicSlugs=array", type: "practice" as const },
      { title: "NeetCode Roadmap", url: "https://neetcode.io/roadmap", type: "course" as const },
      { title: "GeeksforGeeks DSA", url: "https://www.geeksforgeeks.org/data-structures/", type: "article" as const },
    ]
  },
  {
    icon: Layers,
    title: "Object-Oriented Design",
    description: "SOLID principles, design patterns, clean code, and building maintainable systems.",
    difficulty: "Intermediate" as const,
    color: "bg-green-500",
    resources: [
      { title: "Refactoring Guru", url: "https://refactoring.guru/design-patterns", type: "article" as const },
      { title: "Head First Design Patterns", url: "https://www.oreilly.com/library/view/head-first-design/9781492077992/", type: "article" as const },
      { title: "Clean Code Java", url: "https://github.com/leonardolemie/clean-code-java", type: "article" as const },
    ]
  },
  {
    icon: Zap,
    title: "Multithreading & Concurrency",
    description: "Thread management, synchronization, concurrent collections, and parallel programming.",
    difficulty: "Advanced" as const,
    color: "bg-red-500",
    resources: [
      { title: "Java Concurrency in Practice", url: "https://jcip.net/", type: "article" as const },
      { title: "Baeldung Concurrency", url: "https://www.baeldung.com/java-concurrency", type: "article" as const },
      { title: "Java ExecutorService Guide", url: "https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ExecutorService.html", type: "article" as const },
    ]
  },
  {
    icon: Server,
    title: "Spring Framework & Boot",
    description: "Build enterprise applications with Spring Boot, Spring MVC, Spring Data, and more.",
    difficulty: "Intermediate" as const,
    color: "bg-cyan-500",
    resources: [
      { title: "Spring Boot Official Guides", url: "https://spring.io/guides", type: "course" as const },
      { title: "Baeldung Spring", url: "https://www.baeldung.com/spring-boot", type: "article" as const },
      { title: "Spring Boot Tutorial", url: "https://www.tutorialspoint.com/spring_boot/index.htm", type: "course" as const },
    ]
  },
  {
    icon: Network,
    title: "Microservices Architecture",
    description: "Design and implement scalable microservices with Spring Cloud, service discovery, and more.",
    difficulty: "Advanced" as const,
    color: "bg-indigo-500",
    resources: [
      { title: "Microservices.io", url: "https://microservices.io/", type: "article" as const },
      { title: "Spring Cloud Netflix", url: "https://spring.io/projects/spring-cloud-netflix", type: "article" as const },
      { title: "Building Microservices Book", url: "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/", type: "article" as const },
    ]
  },
  {
    icon: Database,
    title: "Database & SQL",
    description: "Master SQL, database design, indexing, transactions, and NoSQL databases.",
    difficulty: "Intermediate" as const,
    color: "bg-orange-500",
    resources: [
      { title: "SQL Zoo", url: "https://sqlzoo.net/", type: "practice" as const },
      { title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "course" as const },
      { title: "MongoDB University", url: "https://learn.mongodb.com/", type: "course" as const },
    ]
  },
  {
    icon: Settings,
    title: "System Design",
    description: "Design scalable systems, understand trade-offs, load balancing, caching, and distributed systems.",
    difficulty: "Advanced" as const,
    color: "bg-pink-500",
    resources: [
      { title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", type: "article" as const },
      { title: "Grokking System Design", url: "https://www.designgurus.io/course/grokking-the-system-design-interview", type: "course" as const },
      { title: "ByteByteGo", url: "https://bytebytego.com/", type: "article" as const },
    ]
  },
  {
    icon: GitBranch,
    title: "Version Control & Git",
    description: "Master Git workflows, branching strategies, and collaborative development.",
    difficulty: "Beginner" as const,
    color: "bg-amber-500",
    resources: [
      { title: "Git Official Documentation", url: "https://git-scm.com/doc", type: "article" as const },
      { title: "Learn Git Branching", url: "https://learngitbranching.js.org/", type: "practice" as const },
      { title: "Atlassian Git Tutorial", url: "https://www.atlassian.com/git/tutorials", type: "course" as const },
    ]
  },
  {
    icon: Lock,
    title: "Security Best Practices",
    description: "Implement authentication, authorization, OWASP principles, and secure coding practices.",
    difficulty: "Advanced" as const,
    color: "bg-teal-500",
    resources: [
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", type: "article" as const },
      { title: "Spring Security", url: "https://spring.io/projects/spring-security", type: "article" as const },
      { title: "JWT.io", url: "https://jwt.io/introduction", type: "article" as const },
    ]
  },
];

export const Curriculum = () => {
  return (
    <section id="curriculum" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Complete SDE Curriculum
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to master Java and crack top SDE interviews. No other course needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => (
            <TopicCard key={index} {...topic} />
          ))}
        </div>
      </div>
    </section>
  );
};
