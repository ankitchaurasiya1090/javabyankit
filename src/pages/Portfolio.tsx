import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Mail, Phone, Linkedin, Github, MapPin, GraduationCap, Briefcase,
  Code2, Database, Cloud, TestTube, Brain, Zap, Server, Layers, ChevronDown, Sparkles
} from "lucide-react";
import ankitPhoto from "@/assets/ankit-profile.jpg";
import spiderBg from "@/assets/spiderman-web-bg.jpg";
import spiderLogo from "@/assets/spider-logo.png";
import spidermanSwing from "@/assets/spiderman-swing.png";

/* ─── Spiderman building jump animation ─── */
const SpidermanJump = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], ["-15%", "20%", "50%", "80%", "115%"]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["60px", "-80px", "30px", "-60px", "40px"]);
  const rotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-20, 15, -10, 20, -15]);
  const scaleVal = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.8, 1.1, 0.9, 1.05, 0.8]);
  const webOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.4, 0.4, 0]);

  return (
    <div ref={ref} className="relative h-[300px] overflow-hidden pointer-events-none" style={{ background: "transparent" }}>
      {/* City buildings silhouette */}
      <svg className="absolute bottom-0 w-full h-[180px]" viewBox="0 0 1200 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
        </defs>
        {/* Buildings */}
        <rect x="0" y="60" width="60" height="120" fill="url(#buildingGrad)" />
        <rect x="5" y="70" width="12" height="8" fill="rgba(220,38,38,0.3)" />
        <rect x="25" y="85" width="12" height="8" fill="rgba(59,130,246,0.2)" />
        
        <rect x="70" y="30" width="80" height="150" fill="url(#buildingGrad)" />
        <rect x="80" y="40" width="10" height="8" fill="rgba(220,38,38,0.4)" />
        <rect x="100" y="55" width="10" height="8" fill="rgba(255,255,100,0.3)" />
        <rect x="80" y="75" width="10" height="8" fill="rgba(59,130,246,0.3)" />
        <rect x="120" y="40" width="10" height="8" fill="rgba(255,255,100,0.2)" />
        
        <rect x="160" y="80" width="50" height="100" fill="url(#buildingGrad)" />
        <rect x="170" y="90" width="8" height="6" fill="rgba(220,38,38,0.3)" />
        
        <rect x="220" y="20" width="70" height="160" fill="url(#buildingGrad)" />
        <rect x="230" y="30" width="10" height="8" fill="rgba(255,255,100,0.4)" />
        <rect x="255" y="50" width="10" height="8" fill="rgba(59,130,246,0.2)" />
        <rect x="230" y="70" width="10" height="8" fill="rgba(220,38,38,0.3)" />
        
        <rect x="300" y="50" width="90" height="130" fill="url(#buildingGrad)" />
        <rect x="310" y="60" width="10" height="8" fill="rgba(255,255,100,0.3)" />
        <rect x="340" y="75" width="10" height="8" fill="rgba(220,38,38,0.4)" />
        <rect x="360" y="60" width="10" height="8" fill="rgba(59,130,246,0.3)" />
        
        <rect x="400" y="70" width="55" height="110" fill="url(#buildingGrad)" />
        
        <rect x="470" y="15" width="85" height="165" fill="url(#buildingGrad)" />
        <rect x="480" y="25" width="10" height="8" fill="rgba(255,255,100,0.4)" />
        <rect x="510" y="45" width="10" height="8" fill="rgba(220,38,38,0.3)" />
        <rect x="480" y="65" width="10" height="8" fill="rgba(59,130,246,0.4)" />
        
        <rect x="565" y="55" width="60" height="125" fill="url(#buildingGrad)" />
        <rect x="575" y="65" width="8" height="6" fill="rgba(255,255,100,0.3)" />
        
        <rect x="635" y="35" width="75" height="145" fill="url(#buildingGrad)" />
        <rect x="645" y="45" width="10" height="8" fill="rgba(220,38,38,0.4)" />
        <rect x="675" y="60" width="10" height="8" fill="rgba(59,130,246,0.3)" />
        
        <rect x="720" y="65" width="50" height="115" fill="url(#buildingGrad)" />
        
        <rect x="780" y="25" width="90" height="155" fill="url(#buildingGrad)" />
        <rect x="790" y="35" width="10" height="8" fill="rgba(255,255,100,0.4)" />
        <rect x="820" y="50" width="10" height="8" fill="rgba(220,38,38,0.3)" />
        <rect x="840" y="35" width="10" height="8" fill="rgba(59,130,246,0.2)" />
        
        <rect x="880" y="60" width="65" height="120" fill="url(#buildingGrad)" />
        <rect x="890" y="70" width="8" height="6" fill="rgba(255,255,100,0.3)" />
        
        <rect x="955" y="40" width="80" height="140" fill="url(#buildingGrad)" />
        <rect x="965" y="50" width="10" height="8" fill="rgba(220,38,38,0.4)" />
        <rect x="995" y="65" width="10" height="8" fill="rgba(255,255,100,0.2)" />
        
        <rect x="1045" y="75" width="50" height="105" fill="url(#buildingGrad)" />
        
        <rect x="1105" y="30" width="95" height="150" fill="url(#buildingGrad)" />
        <rect x="1115" y="40" width="10" height="8" fill="rgba(59,130,246,0.4)" />
        <rect x="1145" y="55" width="10" height="8" fill="rgba(220,38,38,0.3)" />
      </svg>

      {/* Web trail */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{ opacity: webOpacity }}
      >
        <svg className="w-full h-full" viewBox="0 0 1200 300" preserveAspectRatio="none">
          <motion.path
            d="M0,200 Q150,80 300,180 Q450,40 600,160 Q750,60 900,140 Q1050,30 1200,180"
            fill="none"
            stroke="rgba(220,38,38,0.2)"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
        </svg>
      </motion.div>

      {/* Spiderman swinging */}
      <motion.div
        className="absolute z-10"
        style={{ x, y, rotate, scale: scaleVal, top: "20%" }}
      >
        <img
          src={spidermanSwing}
          alt="Spider-Man swinging"
          className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]"
          style={{ filter: "brightness(0) saturate(100%) invert(14%) sepia(95%) saturate(6000%) hue-rotate(358deg) brightness(95%)" }}
        />
      </motion.div>

      {/* Red glow following spiderman */}
      <motion.div
        className="absolute w-20 h-20 rounded-full pointer-events-none"
        style={{
          x, y,
          top: "25%",
          background: "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
    </div>
  );
};

/* ─── Web string SVG animation ─── */
const WebStrings = () => {
  const lines = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: i * 30,
    delay: i * 0.15,
  }));
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
      {lines.map((l) => (
        <motion.line
          key={l.id}
          x1="500" y1="500"
          x2={500 + 600 * Math.cos((l.angle * Math.PI) / 180)}
          y2={500 + 600 * Math.sin((l.angle * Math.PI) / 180)}
          stroke="rgba(220,38,38,0.15)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: l.delay, ease: "easeOut" }}
        />
      ))}
      {[150, 250, 350, 450].map((r, i) => (
        <motion.circle
          key={i}
          cx="500" cy="500" r={r}
          fill="none"
          stroke="rgba(220,38,38,0.08)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1.5 + i * 0.3 }}
        />
      ))}
    </svg>
  );
};

/* ─── Floating particles ─── */
const SpiderParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    dur: Math.random() * 4 + 3,
    delay: Math.random() * 3,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: p.size > 2 ? "#dc2626" : "#3b82f6",
            boxShadow: p.size > 2 ? "0 0 8px #dc2626" : "0 0 4px #3b82f6",
          }}
          animate={{ opacity: [0, 1, 0], scale: [1, 1.8, 1], y: [0, -30, 0] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay }}
        />
      ))}
    </div>
  );
};

/* ─── Web shooter trail ─── */
const WebShooter = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="absolute h-[2px] rounded-full"
    style={{
      width: "120px",
      background: "linear-gradient(90deg, transparent, #dc2626, #fff)",
      top: `${20 + delay * 15}%`,
      left: "-120px",
    }}
    animate={{ x: ["0vw", "120vw"], y: [0, 150] }}
    transition={{ duration: 1.5, repeat: Infinity, delay: delay * 3 + 1, repeatDelay: 10, ease: "easeIn" }}
  />
);

/* ─── Glitch text effect ─── */
const GlitchText = ({ children, className = "" }: { children: string; className?: string }) => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`relative inline-block ${className}`}>
      {glitch && (
        <>
          <span className="absolute top-0 left-0 text-red-500 opacity-70" style={{ clipPath: "inset(20% 0 40% 0)", transform: "translate(-3px, -2px)" }}>{children}</span>
          <span className="absolute top-0 left-0 text-blue-500 opacity-70" style={{ clipPath: "inset(60% 0 10% 0)", transform: "translate(3px, 2px)" }}>{children}</span>
        </>
      )}
      {children}
    </span>
  );
};

/* ─── Data ─── */
const skills = [
  { category: "Languages", items: ["Java", "SQL", "JavaScript"], icon: Code2, color: "#dc2626" },
  { category: "Frameworks", items: ["Spring Boot", "Hibernate", "Spring Security"], icon: Layers, color: "#2563eb" },
  { category: "Architecture", items: ["Microservices", "REST APIs", "Distributed Systems", "OAuth2", "JWT"], icon: Server, color: "#dc2626" },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "Redis"], icon: Database, color: "#2563eb" },
  { category: "Cloud & DevOps", items: ["AWS (EC2, RDS, S3)", "Docker", "Jenkins", "CI/CD"], icon: Cloud, color: "#dc2626" },
  { category: "Testing", items: ["JUnit", "Mockito"], icon: TestTube, color: "#2563eb" },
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
  }
];

const stats = [
  { label: "LeetCode Problems", value: "300+", icon: Brain },
  { label: "System Performance", value: "20%↑", icon: Zap },
  { label: "Query Latency", value: "30%↓", icon: Database },
  { label: "API Calls Reduced", value: "25%↓", icon: Server },
];

/* ─── Main Component ─── */
const Portfolio = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const [showSpider, setShowSpider] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowSpider(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
      <Header />

      {/* ═══════ HERO ═══════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic BG */}
        <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
          <img src={spiderBg} alt="" className="w-full h-full object-cover opacity-40" />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.8) 70%, #0a0a0a 100%)" }} />

        <WebStrings />
        <SpiderParticles />
        <WebShooter delay={0} />
        <WebShooter delay={1} />
        <WebShooter delay={2} />

        {/* Spider logo watermark */}
        <motion.img
          src={spiderLogo}
          alt=""
          className="absolute opacity-5 pointer-events-none"
          style={{ width: "600px", right: "-100px", top: "10%" }}
          animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            {/* Profile with spider-sense ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, type: "spring", stiffness: 60 }}
              className="relative"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {/* Spider-sense pulsing rings */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full"
                    style={{ border: "2px solid rgba(220,38,38,0.3)" }}
                    animate={{ scale: [1, 1.5 + i * 0.2], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                  />
                ))}
                {/* Rotating border */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, #dc2626, #2563eb, #dc2626, transparent, #dc2626)",
                    padding: "4px",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full rounded-full" style={{ background: "#0a0a0a" }} />
                </motion.div>
                <img
                  src={ankitPhoto}
                  alt="Ankit Chaurasiya"
                  className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] rounded-full object-cover object-top"
                  style={{ boxShadow: "0 0 40px rgba(220,38,38,0.3)" }}
                />
                {/* Badge */}
                <motion.div
                  className="absolute -bottom-2 -right-2 rounded-full px-4 py-2 shadow-lg"
                  style={{ background: "linear-gradient(135deg, #dc2626, #991b1b)", boxShadow: "0 0 20px rgba(220,38,38,0.5)" }}
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                >
                  <span className="text-white text-sm font-bold">🕷️ Open to Work</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Hero Text */}
            <div className="text-center lg:text-left space-y-6 flex-1">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2"
                style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)" }}
              >
                <Sparkles className="w-4 h-4" style={{ color: "#dc2626" }} />
                <span style={{ color: "#f87171" }} className="text-sm font-mono">Software Development Engineer</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                <span style={{ color: "#e5e5e5" }}>Hi, I'm </span>
                <br />
                <span className="text-6xl md:text-8xl lg:text-9xl font-black inline-block tracking-tight" style={{
                    background: "linear-gradient(135deg, #dc2626, #ef4444, #3b82f6, #dc2626)",
                    backgroundSize: "300% 300%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 0 30px rgba(220,38,38,0.4))",
                  }}>
                  <GlitchText>ANKIT</GlitchText>
                </span>
                <br />
                <span className="text-4xl md:text-6xl lg:text-7xl font-black inline-block tracking-tight" style={{
                    background: "linear-gradient(135deg, #3b82f6, #60a5fa, #dc2626, #3b82f6)",
                    backgroundSize: "300% 300%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 0 30px rgba(59,130,246,0.4))",
                  }}>
                  <GlitchText>CHAURASIYA</GlitchText>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-lg md:text-xl max-w-xl leading-relaxed font-mono"
                style={{ color: "rgba(200,200,200,0.7)" }}
              >
                Building scalable backend systems with <span style={{ color: "#dc2626" }}>Java</span>, Spring Boot & AWS.
                Performance obsessed. Fault-tolerant architectures. <span style={{ color: "#3b82f6" }}>Zero downtime.</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start"
              >
                {[
                  { href: "mailto:ankitchaurasiya109@gmail.com", icon: Mail, label: "Email", bg: "#dc2626" },
                  { href: "tel:+916387051443", icon: Phone, label: "+91-6387051443", bg: "transparent" },
                  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn", bg: "#2563eb" },
                  { href: "https://github.com", icon: Github, label: "GitHub", bg: "transparent" },
                ].map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300"
                    style={{
                      background: link.bg === "transparent" ? "rgba(255,255,255,0.05)" : link.bg,
                      border: `1px solid ${link.bg === "transparent" ? "rgba(255,255,255,0.15)" : link.bg}`,
                      color: "#fff",
                    }}
                    whileHover={{ scale: 1.08, boxShadow: `0 0 25px ${link.bg === "transparent" ? "rgba(255,255,255,0.1)" : link.bg + "80"}` }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <link.icon className="w-4 h-4" /> {link.label}
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Spider dropping animation */}
        <AnimatePresence>
          {showSpider && (
            <motion.div
              className="absolute z-20"
              style={{ right: "12%", top: 0 }}
              initial={{ y: -100 }}
              animate={{ y: [0, 120, 115, 120] }}
              transition={{ duration: 2, times: [0, 0.6, 0.8, 1] }}
            >
              <div className="w-[1px] h-[120px]" style={{ background: "linear-gradient(180deg, transparent, rgba(220,38,38,0.5))" }} />
              <motion.img
                src={spiderLogo}
                alt="Spider"
                className="w-10 h-10 -ml-[18px]"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" style={{ color: "rgba(220,38,38,0.5)" }} />
        </motion.div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0a0a, #110a0a, #0a0a0a)" }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(220,38,38,0.1) 49px, rgba(220,38,38,0.1) 50px), repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(220,38,38,0.1) 49px, rgba(220,38,38,0.1) 50px)"
          }} />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, rotateX: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, type: "spring" }}
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(220,38,38,0.2)" }}
                className="relative rounded-2xl p-6 text-center"
                style={{
                  background: "rgba(220,38,38,0.05)",
                  border: "1px solid rgba(220,38,38,0.15)",
                }}
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3" style={{ color: "#dc2626" }} />
                <div className="text-3xl md:text-4xl font-black font-mono mb-1" style={{ color: "#f87171" }}>{stat.value}</div>
                <div className="text-sm" style={{ color: "rgba(200,200,200,0.5)" }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SpidermanJump />


      <section className="py-24 px-4" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              className="inline-block text-sm font-bold px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(220,38,38,0.15)", color: "#f87171", border: "1px solid rgba(220,38,38,0.3)" }}
            >
              🕸️ Tech Arsenal
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: "#e5e5e5" }}>
              <GlitchText>Technical Skills</GlitchText>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -10, boxShadow: `0 0 40px ${skill.color}30` }}
                className="group rounded-2xl p-6 relative overflow-hidden"
                style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${skill.color}25` }}
              >
                {/* Top accent line */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: skill.color }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                />
                <div className="p-3 rounded-xl inline-flex mb-4" style={{ background: `${skill.color}15` }}>
                  <skill.icon className="w-6 h-6" style={{ color: skill.color }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "#e5e5e5" }}>{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.05 }}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{ background: "rgba(255,255,255,0.05)", color: "rgba(200,200,200,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ EXPERIENCE ═══════ */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "#080808" }}>
        {/* Web corner decoration */}
        <svg className="absolute top-0 left-0 w-48 h-48 opacity-10" viewBox="0 0 200 200">
          <path d="M0,0 Q100,20 200,200" fill="none" stroke="#dc2626" strokeWidth="1" />
          <path d="M0,0 Q50,60 150,200" fill="none" stroke="#dc2626" strokeWidth="1" />
          <path d="M0,0 Q20,100 100,200" fill="none" stroke="#dc2626" strokeWidth="1" />
          <path d="M0,0 Q5,50 30,200" fill="none" stroke="#dc2626" strokeWidth="1" />
        </svg>

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(37,99,235,0.15)", color: "#60a5fa", border: "1px solid rgba(37,99,235,0.3)" }}>
              ⚡ Career
            </span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: "#e5e5e5" }}>Experience</h2>
          </motion.div>

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="rounded-2xl p-8 relative overflow-hidden"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(37,99,235,0.15)" }}>
                {/* Animated side bar */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ background: "linear-gradient(180deg, #dc2626, #2563eb)" }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold" style={{ color: "#e5e5e5" }}>{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1" style={{ color: "rgba(200,200,200,0.5)" }}>
                      <Briefcase className="w-4 h-4" />
                      <span className="font-medium">{exp.company}</span>
                      <span>·</span>
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <span className="mt-2 md:mt-0 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-mono"
                    style={{ background: "rgba(220,38,38,0.1)", color: "#f87171", border: "1px solid rgba(220,38,38,0.2)" }}>
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.achievements.map((a, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#dc2626", boxShadow: "0 0 8px #dc2626" }} />
                      <span style={{ color: "rgba(200,200,200,0.7)" }} className="leading-relaxed">{a}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <SpidermanJump />


      <section className="py-24 px-4" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(220,38,38,0.15)", color: "#f87171", border: "1px solid rgba(220,38,38,0.3)" }}>
              🕷️ Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: "#e5e5e5" }}>Projects</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, type: "spring", stiffness: 80 }}
                whileHover={{ y: -10, boxShadow: "0 0 50px rgba(220,38,38,0.15)" }}
                className="rounded-2xl relative overflow-hidden group"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(220,38,38,0.1)" }}
              >
                {/* Top glow bar */}
                <motion.div
                  className="h-1"
                  style={{ background: `linear-gradient(90deg, #dc2626, #2563eb, #dc2626)`, backgroundSize: "200% 100%" }}
                  animate={{ backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "#e5e5e5" }}>{project.title}</h3>
                  <p className="mb-4 leading-relaxed" style={{ color: "rgba(200,200,200,0.6)" }}>{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, j) => (
                      <span key={j} className="px-3 py-1 rounded-lg text-xs font-bold"
                        style={{ background: "rgba(220,38,38,0.15)", color: "#f87171", border: "1px solid rgba(220,38,38,0.2)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "rgba(200,200,200,0.6)" }}>
                        <Zap className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#dc2626" }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ DSA / PROBLEM SOLVING ═══════ */}
      <section className="py-24 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a0505 50%, #0a0a0a 100%)" }}>
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url(${spiderBg})`, backgroundSize: "cover" }}
        />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Brain className="w-16 h-16 mx-auto mb-6" style={{ color: "#dc2626" }} />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ color: "#e5e5e5" }}>
              Problem Solving
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: "rgba(200,200,200,0.6)" }}>
              Solved <span style={{ color: "#dc2626" }} className="font-black">300+</span> problems on LeetCode & Codeforces.
              Proficient in Graphs, Dynamic Programming, Trees, Sorting & Recursion.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {["Graphs", "Dynamic Programming", "Trees", "Sorting", "Recursion", "Competitive Programming"].map((topic, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(220,38,38,0.3)" }}
                  className="px-5 py-2.5 rounded-full text-sm font-medium"
                  style={{ background: "rgba(220,38,38,0.1)", color: "#f87171", border: "1px solid rgba(220,38,38,0.2)" }}
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ EDUCATION ═══════ */}
      <section className="py-24 px-4" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block text-sm font-bold px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(37,99,235,0.15)", color: "#60a5fa", border: "1px solid rgba(37,99,235,0.3)" }}>
              🎓 Education
            </span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: "#e5e5e5" }}>Academic Background</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl p-8"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(37,99,235,0.15)" }}
          >
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl flex-shrink-0" style={{ background: "linear-gradient(135deg, #dc2626, #2563eb)" }}>
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold" style={{ color: "#e5e5e5" }}>Chandigarh University</h3>
                <p className="mt-1" style={{ color: "rgba(200,200,200,0.6)" }}>Bachelor of Engineering in Computer Science</p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-1 text-sm" style={{ color: "rgba(200,200,200,0.5)" }}>
                    <MapPin className="w-4 h-4" /> Chandigarh, India
                  </span>
                  <span className="text-sm" style={{ color: "rgba(200,200,200,0.5)" }}>2021 – 2025</span>
                </div>
                <div className="mt-4 inline-flex items-center rounded-full px-4 py-2"
                  style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.2)" }}>
                  <span className="font-bold" style={{ color: "#f87171" }}>CGPA: 7.3 / 10</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-24 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #1e1b4b 50%, #7f1d1d 100%)" }}>
        <SpiderParticles />
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `url(${spiderBg})`, backgroundSize: "cover" }}
        />
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={spiderLogo}
              alt=""
              className="w-16 h-16 mx-auto mb-6 opacity-60"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Let's Build Something <span style={{ color: "#f87171" }}>Amazing</span>
            </h2>
            <p className="text-xl mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
              I'm looking for SDE opportunities where I can contribute to production-grade systems.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="mailto:ankitchaurasiya109@gmail.com"
                className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full"
                style={{ background: "#dc2626", color: "#fff", boxShadow: "0 0 30px rgba(220,38,38,0.5)" }}
                whileHover={{ scale: 1.08, boxShadow: "0 0 50px rgba(220,38,38,0.7)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" /> Get In Touch
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full"
                style={{ background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.2)", color: "#fff" }}
                whileHover={{ scale: 1.08, background: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" /> Connect on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
