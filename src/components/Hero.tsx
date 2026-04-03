import { Button } from "@/components/ui/button";
import { Code2, Target, Trophy, Star, Rocket } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import ufoImg from "@/assets/ufo.png";
import alienImg from "@/assets/alien.png";

const StarField = () => {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            background: star.size > 2 ? "#4ade80" : "#ffffff",
            boxShadow: star.size > 2 ? "0 0 6px #4ade80" : "0 0 3px #fff",
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const ShootingStar = () => {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-[2px] rounded-full"
          style={{
            width: "80px",
            background: "linear-gradient(90deg, transparent, #4ade80, #fff)",
            top: `${15 + i * 25}%`,
            left: "-80px",
          }}
          animate={{
            x: ["0vw", "120vw"],
            y: [0, 200],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 4 + 2,
            repeatDelay: 8,
            ease: "easeIn",
          }}
        />
      ))}
    </>
  );
};

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yUfo = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityUfo = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLanded(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToCurriculum = () => {
    document.getElementById("curriculum")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #030014 0%, #0a0a2e 40%, #1a0a3e 70%, #0f172a 100%)" }}
    >
      <StarField />
      <ShootingStar />

      {/* Nebula glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)", filter: "blur(60px)" }} />

      {/* Earth at bottom */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-t-full opacity-40"
        style={{
          background: "radial-gradient(ellipse at center top, #1e40af 0%, #1e3a5f 30%, #0f172a 70%)",
          boxShadow: "0 -20px 80px rgba(59, 130, 246, 0.3), 0 -5px 30px rgba(74, 222, 128, 0.2)",
        }}
      />
      {/* Earth atmosphere glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[900px] h-[200px] rounded-t-full opacity-20"
        style={{ background: "radial-gradient(ellipse at center top, #4ade80 0%, transparent 60%)" }} />

      {/* UFO with tractor beam */}
      <motion.div
        className="absolute z-20"
        style={{ y: yUfo, opacity: opacityUfo, right: "8%", top: "5%" }}
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={ufoImg} alt="UFO" width={200} height={200} className="drop-shadow-[0_0_30px_rgba(74,222,128,0.6)]" />
          {/* Tractor beam */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-full"
            style={{
              width: "4px",
              height: "300px",
              background: "linear-gradient(180deg, rgba(74,222,128,0.8) 0%, rgba(74,222,128,0) 100%)",
              filter: "blur(3px)",
            }}
            animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [1, 3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* Alien mascot */}
      <motion.div
        className="absolute z-20 left-[5%] bottom-[15%]"
        initial={{ scale: 0, opacity: 0 }}
        animate={landed ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <img src={alienImg} alt="Alien coder" width={140} height={140} className="drop-shadow-[0_0_20px_rgba(74,222,128,0.4)]" />
          {/* Speech bubble */}
          <motion.div
            className="absolute -top-16 left-20 px-4 py-2 rounded-xl text-sm font-mono font-bold"
            style={{
              background: "rgba(74,222,128,0.15)",
              border: "1px solid rgba(74,222,128,0.4)",
              color: "#4ade80",
              backdropFilter: "blur(10px)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={landed ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, type: "spring" }}
          >
            {"< Hello, World! />"}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Main content */}
      <div className="container relative z-10 mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5"
            style={{
              background: "rgba(74,222,128,0.1)",
              border: "1px solid rgba(74,222,128,0.3)",
              color: "#4ade80",
            }}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Rocket className="h-4 w-4" />
            <span className="text-sm font-mono font-medium tracking-wide">🛸 The Complete SDE Java Roadmap</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <span style={{ color: "#e2e8f0" }}>Master </span>
            <motion.span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #4ade80, #22d3ee, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Java
            </motion.span>
            <br />
            <motion.span
              className="inline-block text-4xl md:text-5xl lg:text-6xl mt-2"
              style={{ color: "#94a3b8" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Crack Any{" "}
              <span style={{
                background: "linear-gradient(90deg, #f97316, #eab308)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                SDE Role
              </span>{" "}
              👽
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-mono"
            style={{ color: "rgba(148,163,184,0.9)" }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Your all-in-one platform to become a top-tier Software Development Engineer.
            Comprehensive curriculum, best resources, <span style={{ color: "#4ade80" }}>zero fluff</span>.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <Button
              size="lg"
              onClick={scrollToCurriculum}
              className="text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105 border-0"
              style={{
                background: "linear-gradient(135deg, #4ade80, #22c55e)",
                color: "#030014",
                boxShadow: "0 0 30px rgba(74,222,128,0.4)",
              }}
            >
              <Target className="mr-2 h-5 w-5" />
              Start Learning
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
              style={{
                border: "2px solid rgba(74,222,128,0.3)",
                background: "rgba(74,222,128,0.05)",
                color: "#4ade80",
              }}
            >
              <Code2 className="mr-2 h-5 w-5" />
              View Roadmap
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            {[
              { num: "10+", label: "Core Topics", icon: "🪐" },
              { num: "100+", label: "Curated Resources", icon: "🌌" },
              { num: "1000+", label: "Practice Problems", icon: "☄️" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(74,222,128,0.05)",
                  border: "1px solid rgba(74,222,128,0.15)",
                  backdropFilter: "blur(10px)",
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(74,222,128,0.2)",
                  borderColor: "rgba(74,222,128,0.4)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-bold font-mono mb-2" style={{ color: "#4ade80" }}>{stat.num}</div>
                <div className="text-sm" style={{ color: "#94a3b8" }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full flex items-start justify-center p-2"
          style={{ border: "2px solid rgba(74,222,128,0.3)" }}>
          <motion.div
            className="w-1.5 h-3 rounded-full"
            style={{ background: "#4ade80" }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};
