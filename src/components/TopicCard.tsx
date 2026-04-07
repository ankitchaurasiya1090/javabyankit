import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, BookOpenText, ArrowRight, Sparkles } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface TopicCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  color: string;
  onLearnClick: () => void;
  sections: number;
  progress?: { completed: number; total: number; percentage: number };
}

const difficultyConfig = {
  Beginner: { color: "#4ade80", bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.3)", label: "🌱 Beginner" },
  Intermediate: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", label: "🔥 Intermediate" },
  Advanced: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", label: "🚀 Advanced" },
};

const colorMap: Record<string, { gradient: string; glow: string; iconColor: string; particle: string }> = {
  "bg-blue-500": { gradient: "linear-gradient(135deg, #3b82f6, #6366f1)", glow: "rgba(59,130,246,0.3)", iconColor: "#60a5fa", particle: "#3b82f6" },
  "bg-purple-500": { gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)", glow: "rgba(139,92,246,0.3)", iconColor: "#a78bfa", particle: "#8b5cf6" },
  "bg-emerald-500": { gradient: "linear-gradient(135deg, #10b981, #34d399)", glow: "rgba(16,185,129,0.3)", iconColor: "#34d399", particle: "#10b981" },
  "bg-green-500": { gradient: "linear-gradient(135deg, #22c55e, #4ade80)", glow: "rgba(34,197,94,0.3)", iconColor: "#4ade80", particle: "#22c55e" },
  "bg-red-500": { gradient: "linear-gradient(135deg, #ef4444, #f97316)", glow: "rgba(239,68,68,0.3)", iconColor: "#f87171", particle: "#ef4444" },
  "bg-cyan-500": { gradient: "linear-gradient(135deg, #06b6d4, #22d3ee)", glow: "rgba(6,182,212,0.3)", iconColor: "#22d3ee", particle: "#06b6d4" },
  "bg-indigo-500": { gradient: "linear-gradient(135deg, #6366f1, #818cf8)", glow: "rgba(99,102,241,0.3)", iconColor: "#818cf8", particle: "#6366f1" },
  "bg-orange-500": { gradient: "linear-gradient(135deg, #f97316, #fb923c)", glow: "rgba(249,115,22,0.3)", iconColor: "#fb923c", particle: "#f97316" },
  "bg-pink-500": { gradient: "linear-gradient(135deg, #ec4899, #f472b6)", glow: "rgba(236,72,153,0.3)", iconColor: "#f472b6", particle: "#ec4899" },
  "bg-amber-500": { gradient: "linear-gradient(135deg, #f59e0b, #fbbf24)", glow: "rgba(245,158,11,0.3)", iconColor: "#fbbf24", particle: "#f59e0b" },
  "bg-teal-500": { gradient: "linear-gradient(135deg, #14b8a6, #2dd4bf)", glow: "rgba(20,184,166,0.3)", iconColor: "#2dd4bf", particle: "#14b8a6" },
};

export const TopicCard = ({
  icon: Icon,
  title,
  description,
  difficulty,
  color,
  onLearnClick,
  sections,
  progress,
}: TopicCardProps) => {
  const dc = difficultyConfig[difficulty];
  const cm = colorMap[color] || colorMap["bg-blue-500"];

  return (
    <motion.div
      className="group relative cursor-pointer"
      whileHover={{ y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={onLearnClick}
    >
      {/* Animated hover glow */}
      <motion.div
        className="absolute -inset-1 rounded-2xl"
        style={{ background: cm.gradient, filter: "blur(20px)" }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.5 }}
        transition={{ duration: 0.4 }}
      />

      {/* Floating particles on hover */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100"
          style={{ background: cm.particle, left: `${20 + i * 30}%`, bottom: "10%" }}
          animate={{
            y: [0, -40 - i * 15, -80],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeOut",
          }}
        />
      ))}

      <div
        className="relative rounded-2xl overflow-hidden h-full"
        style={{
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid rgba(74, 222, 128, 0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Animated top gradient bar */}
        <motion.div
          className="h-1 w-full"
          style={{ background: cm.gradient }}
          initial={{ scaleX: 0, transformOrigin: "left" }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {/* Shimmer effect on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `linear-gradient(105deg, transparent 40%, ${cm.glow} 45%, transparent 50%)`,
            backgroundSize: "200% 100%",
            animation: "shimmer 2s ease-in-out infinite",
          }}
        />

        <div className="p-6 space-y-4 relative z-10">
          <div className="flex items-start justify-between">
            <motion.div
              className="p-3 rounded-xl transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${cm.glow}, transparent)`,
                border: `1px solid ${cm.glow}`,
              }}
              whileHover={{ rotate: 15, scale: 1.15 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className="h-6 w-6" style={{ color: cm.iconColor }} />
            </motion.div>
            <motion.span
              className="px-3 py-1 rounded-full text-xs font-mono font-medium"
              style={{
                background: dc.bg,
                color: dc.color,
                border: `1px solid ${dc.border}`,
              }}
              whileHover={{ scale: 1.05 }}
            >
              {dc.label}
            </motion.span>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold" style={{ color: "#e2e8f0" }}>
              {title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(148, 163, 184, 0.7)" }}>
              {description}
            </p>
          </div>

          {progress && progress.total > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span style={{ color: "rgba(148, 163, 184, 0.7)" }}>Progress</span>
                <div className="flex items-center gap-1.5">
                  {progress.percentage === 100 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Sparkles className="h-3 w-3" style={{ color: cm.iconColor }} />
                    </motion.div>
                  )}
                  <span style={{ color: cm.iconColor }}>
                    {progress.completed}/{progress.total}
                  </span>
                </div>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: cm.gradient }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress.percentage}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 text-xs font-mono" style={{ color: "rgba(148, 163, 184, 0.6)" }}>
            <div className="flex items-center gap-1.5">
              <BookOpenText className="h-3.5 w-3.5" />
              <span>{sections} sections</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Practice</span>
            </div>
          </div>

          <motion.button
            className="w-full mt-2 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 overflow-hidden relative"
            style={{
              background: cm.gradient,
              color: "#030014",
              boxShadow: `0 4px 15px ${cm.glow}`,
            }}
            whileHover={{ boxShadow: `0 8px 25px ${cm.glow}`, gap: "12px" }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.stopPropagation();
              onLearnClick();
            }}
          >
            {progress && progress.percentage > 0 ? "Continue Learning" : "Start Learning"}
            <motion.div
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
            >
              <ArrowRight className="h-4 w-4" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
