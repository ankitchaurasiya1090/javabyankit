import { BookOpen, Target, Users, Zap, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: BookOpen,
    title: "Curated Resources",
    description: "Only the best learning materials from industry experts, updated regularly.",
    gradient: "linear-gradient(135deg, #4ade80, #22d3ee)",
    glow: "rgba(74, 222, 128, 0.3)",
    emoji: "📚",
  },
  {
    icon: Target,
    title: "Interview Focused",
    description: "Every topic aligned with what top companies ask in SDE interviews.",
    gradient: "linear-gradient(135deg, #f97316, #eab308)",
    glow: "rgba(249, 115, 22, 0.3)",
    emoji: "🎯",
  },
  {
    icon: Zap,
    title: "Practical Approach",
    description: "Learn by building real projects and solving actual coding problems.",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    glow: "rgba(139, 92, 246, 0.3)",
    emoji: "⚡",
  },
  {
    icon: Users,
    title: "Complete Coverage",
    description: "From Java basics to advanced system design - everything in one place.",
    gradient: "linear-gradient(135deg, #22d3ee, #3b82f6)",
    glow: "rgba(34, 211, 238, 0.3)",
    emoji: "🌍",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export const Features = () => {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="features"
      ref={ref}
      className="relative py-24 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0f172a 0%, #030014 50%, #0a0a2e 100%)",
      }}
    >
      {/* Background effects */}
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.3), transparent)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #4ade80 0%, transparent 70%)",
          filter: "blur(100px)",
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
              background: "rgba(74,222,128,0.08)",
              border: "1px solid rgba(74,222,128,0.2)",
            }}
          >
            <Sparkles className="h-4 w-4" style={{ color: "#4ade80" }} />
            <span className="text-sm font-mono" style={{ color: "#4ade80" }}>
              Why Choose Us
            </span>
          </motion.div>

          <h2
            className="text-4xl md:text-6xl font-bold"
            style={{ color: "#e2e8f0" }}
          >
            Why This{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #4ade80, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Platform
            </span>
            ?
          </h2>
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto font-mono"
            style={{ color: "rgba(148, 163, 184, 0.8)" }}
          >
            The only resource you'll ever need to become a Java SDE expert
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div
                className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: feature.gradient,
                  filter: "blur(15px)",
                  opacity: 0,
                }}
              />
              <div
                className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: feature.gradient }}
              />

              <div
                className="relative rounded-2xl p-6 h-full"
                style={{
                  background: "rgba(15, 23, 42, 0.8)",
                  border: "1px solid rgba(74, 222, 128, 0.1)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        background: `linear-gradient(135deg, ${feature.glow}, transparent)`,
                      }}
                    >
                      <feature.icon className="h-6 w-6" style={{ color: "#fff" }} />
                    </div>
                    <span className="text-2xl">{feature.emoji}</span>
                  </div>

                  <h3
                    className="text-xl font-bold"
                    style={{ color: "#e2e8f0" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(148, 163, 184, 0.8)" }}
                  >
                    {feature.description}
                  </p>

                  {/* Bottom accent line */}
                  <div
                    className="h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ background: feature.gradient }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div
        className="absolute bottom-0 left-0 w-full h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)",
        }}
      />
    </section>
  );
};
