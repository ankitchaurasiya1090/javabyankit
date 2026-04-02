import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Mail, Phone, Linkedin, Github, MapPin, GraduationCap, Briefcase,
  Code2, Database, Cloud, Shield, TestTube, Brain, ExternalLink,
  ChevronDown, Sparkles, Zap, Server, Layers
} from "lucide-react";
import ankitPhoto from "@/assets/ankit-profile.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  })
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1, scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, type: "spring" as const, stiffness: 100 }
  })
};

const slideIn = (direction: "left" | "right") => ({
  hidden: { opacity: 0, x: direction === "left" ? -80 : 80 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  }
});

const skills = [
  { category: "Languages", items: ["Java", "SQL", "JavaScript"], icon: Code2, color: "from-orange-500 to-red-500" },
  { category: "Frameworks", items: ["Spring Boot", "Hibernate", "Spring Security"], icon: Layers, color: "from-green-500 to-emerald-500" },
  { category: "Architecture", items: ["Microservices", "REST APIs", "Distributed Systems", "OAuth2", "JWT"], icon: Server, color: "from-blue-500 to-cyan-500" },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "Redis"], icon: Database, color: "from-purple-500 to-violet-500" },
  { category: "Cloud & DevOps", items: ["AWS (EC2, RDS, S3)", "Docker", "Jenkins", "CI/CD"], icon: Cloud, color: "from-sky-500 to-blue-500" },
  { category: "Testing", items: ["JUnit", "Mockito"], icon: TestTube, color: "from-pink-500 to-rose-500" },
];

const experiences = [
  {
    role: "Java Engineer Intern",
    company: "HulkHire Tech",
    location: "Remote",
    period: "Oct 2025 – Nov 2025",
    achievements: [
      "Built secure REST APIs for payment systems handling the complete transaction lifecycle",
      "Improved system performance by ~20% with Redis caching, reduced redundant API calls by ~25%",
      "Implemented circuit breakers and automatic retry mechanisms for fault tolerance",
      "Optimized SQL queries reducing database query latency by ~30%"
    ]
  }
];

const projects = [
  {
    title: "Payment Integration System",
    tech: ["Java", "Spring Boot", "Redis", "MySQL"],
    description: "Scalable backend handling high-volume concurrent requests with thread-safe architecture.",
    highlights: [
      "Idempotent APIs preventing duplicate transactions",
      "Redis caching for performance optimization",
      "Fault tolerance with retries and circuit breakers"
    ],
    gradient: "from-amber-500 via-orange-500 to-red-500"
  },
  {
    title: "Inventory & Demand Prediction",
    tech: ["Java", "Spring Boot", "REST APIs", "ML Integration"],
    description: "Real-time inventory management with ML-powered demand forecasting.",
    highlights: [
      "Real-time stock tracking with automated restocking alerts",
      "ML model with 85%+ prediction accuracy",
      "Reduced overstock and stockout incidents"
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500"
  }
];

const stats = [
  { label: "LeetCode Problems", value: "300+", icon: Brain },
  { label: "System Performance", value: "20%↑", icon: Zap },
  { label: "Query Latency", value: "30%↓", icon: Database },
  { label: "API Calls Reduced", value: "25%↓", icon: Server },
];

const Portfolio = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <div className="absolute inset-0 opacity-30">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  background: `radial-gradient(circle, ${['rgba(139,92,246,0.3)', 'rgba(59,130,246,0.3)', 'rgba(236,72,153,0.3)', 'rgba(16,185,129,0.3)', 'rgba(245,158,11,0.3)'][i]} 0%, transparent 70%)`,
                  width: `${300 + i * 100}px`,
                  height: `${300 + i * 100}px`,
                  left: `${10 + i * 18}%`,
                  top: `${10 + i * 12}%`,
                }}
                animate={{
                  x: [0, 30, -20, 0],
                  y: [0, -40, 20, 0],
                  scale: [1, 1.2, 0.9, 1],
                }}
                transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            {/* Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
              className="relative"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{ padding: "4px" }}
                >
                  <div className="w-full h-full rounded-full bg-slate-900" />
                </motion.div>
                <img
                  src={ankitPhoto}
                  alt="Ankit Chaurasiya"
                  className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] rounded-full object-cover object-top"
                />
                <motion.div
                  className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full px-4 py-2 shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                >
                  <span className="text-white text-sm font-bold">Open to Work</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Hero Text */}
            <div className="text-center lg:text-left space-y-6 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-white/90 text-sm">Software Development Engineer</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="text-5xl md:text-7xl font-bold"
              >
                <span className="text-white">Hi, I'm </span>
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Ankit
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed"
              >
                Software Engineer specializing in scalable backend systems with Java, Spring Boot & AWS. 
                Passionate about performance optimization and fault-tolerant architectures.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start"
              >
                <a href="mailto:ankitchaurasiya109@gmail.com" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-5 py-2.5 text-white/90 transition-all duration-300 hover:scale-105 text-sm">
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a href="tel:+916387051443" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-5 py-2.5 text-white/90 transition-all duration-300 hover:scale-105 text-sm">
                  <Phone className="w-4 h-4" /> +91-6387051443
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-full px-5 py-2.5 text-white transition-all duration-300 hover:scale-105 text-sm">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 rounded-full px-5 py-2.5 text-white transition-all duration-300 hover:scale-105 text-sm">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-white/40" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 bg-gradient-to-r from-slate-900 via-purple-900/50 to-slate-900">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="relative group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-500 hover:scale-105">
                  <stat.icon className="w-6 h-6 text-purple-400 mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-16"
          >
            <span className="inline-block bg-gradient-to-r from-violet-500 to-purple-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Tech Stack
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Technical Skills</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 h-full">
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${skill.color}`} />
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${skill.color} bg-opacity-10 mb-4`}>
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, j) => (
                      <motion.span
                        key={j}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + j * 0.05 }}
                        className="px-3 py-1.5 bg-muted text-muted-foreground rounded-lg text-sm font-medium border border-border hover:border-primary/30 transition-colors"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-16"
          >
            <span className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Career
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Experience</h2>
          </motion.div>

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={slideIn("left")}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-500">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground">{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-medium">{exp.company}</span>
                      <span>·</span>
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <span className="mt-2 md:mt-0 inline-flex items-center bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full px-4 py-1.5 text-sm font-medium">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.achievements.map((a, j) => (
                    <motion.li
                      key={j}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={j}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{a}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-16"
          >
            <span className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Projects</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card h-full">
                  <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t, j) => (
                        <span key={j} className={`px-3 py-1 rounded-lg text-xs font-bold text-white bg-gradient-to-r ${project.gradient}`}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-2">
                      {project.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Zap className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DSA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <Brain className="w-16 h-16 text-indigo-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Problem Solving
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Solved <span className="text-indigo-400 font-bold">300+</span> problems on LeetCode & Codeforces. 
              Proficient in Graphs, Dynamic Programming, Trees, Sorting & Recursion.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {["Graphs", "Dynamic Programming", "Trees", "Sorting", "Recursion", "Competitive Programming"].map((topic, i) => (
                <motion.span
                  key={i}
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-full text-sm font-medium backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-12"
          >
            <span className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Education
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Academic Background</h2>
          </motion.div>

          <motion.div
            variants={slideIn("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground">Chandigarh University</h3>
                <p className="text-muted-foreground mt-1">Bachelor of Engineering in Computer Science</p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" /> Chandigarh, India
                  </span>
                  <span className="text-sm text-muted-foreground">2021 – 2025</span>
                </div>
                <div className="mt-4 inline-flex items-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-full px-4 py-2">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">CGPA: 7.3 / 10</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section className="py-24 px-4 bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Something Amazing</h2>
            <p className="text-xl text-white/80 mb-8">
              I'm looking for SDE opportunities where I can contribute to production-grade systems.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:ankitchaurasiya109@gmail.com"
                className="inline-flex items-center gap-2 bg-white text-purple-700 font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-xl"
              >
                <Mail className="w-5 h-5" /> Get In Touch
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white font-bold px-8 py-4 rounded-full hover:bg-white/30 hover:scale-105 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" /> Connect on LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
