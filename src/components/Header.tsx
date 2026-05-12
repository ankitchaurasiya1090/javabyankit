import { Code2, Terminal, User, Rocket, Bot, Music } from "lucide-react";
import { UserMenu } from "./UserMenu";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className="sticky top-0 z-50 w-full transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(3, 0, 20, 0.85)"
          : "rgba(3, 0, 20, 0.4)",
        backdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? "1px solid rgba(74, 222, 128, 0.15)"
          : "1px solid transparent",
        boxShadow: scrolled
          ? "0 4px 30px rgba(0, 0, 0, 0.3), 0 0 40px rgba(74, 222, 128, 0.05)"
          : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <motion.div
            className="relative"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="p-2 rounded-lg"
              style={{
                background: "linear-gradient(135deg, rgba(74,222,128,0.2), rgba(139,92,246,0.2))",
                border: "1px solid rgba(74,222,128,0.3)",
              }}
            >
              <Rocket className="h-5 w-5" style={{ color: "#4ade80" }} />
            </div>
            <div
              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ boxShadow: "0 0 15px rgba(74,222,128,0.4)" }}
            />
          </motion.div>
          <span
            className="font-bold text-lg tracking-wide hidden sm:inline"
            style={{
              background: "linear-gradient(135deg, #4ade80, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Java Mastery
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: "Curriculum", href: "#curriculum" },
            { label: "Features", href: "#features" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{
                color: "rgba(148, 163, 184, 0.9)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#4ade80";
                e.currentTarget.style.background = "rgba(74,222,128,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(148, 163, 184, 0.9)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => window.dispatchEvent(new Event("ambient-music:toggle"))}
            className="ml-1 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(74,222,128,0.08)",
              border: "1px solid rgba(74,222,128,0.25)",
              color: "#4ade80",
            }}
            title="Play / pause ambient music"
          >
            <Music className="h-4 w-4" />
            <span className="hidden lg:inline">Play Music</span>
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <a href="/ai-assistant">
            <Button
              size="sm"
              className="gap-2 rounded-lg border-0 transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, rgba(74,222,128,0.2), rgba(34,211,238,0.15))",
                color: "#4ade80",
                border: "1px solid rgba(74,222,128,0.3)",
              }}
            >
              <Bot className="h-4 w-4" />
              <span className="hidden sm:inline">AI Assistant</span>
            </Button>
          </a>
          <a href="/portfolio">
            <Button
              size="sm"
              className="gap-2 rounded-lg border-0 transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(139, 92, 246, 0.15)",
                color: "#a78bfa",
                border: "1px solid rgba(139, 92, 246, 0.3)",
              }}
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Portfolio</span>
            </Button>
          </a>
          <a href="/compiler">
            <Button
              size="sm"
              className="gap-2 rounded-lg border-0 transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(34, 211, 238, 0.15)",
                color: "#22d3ee",
                border: "1px solid rgba(34, 211, 238, 0.3)",
              }}
            >
              <Terminal className="h-4 w-4" />
              <span className="hidden sm:inline">Compiler</span>
            </Button>
          </a>
          <UserMenu />
        </div>
      </div>
    </motion.header>
  );
};
