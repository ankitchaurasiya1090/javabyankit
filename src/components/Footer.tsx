import { Rocket, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  return (
    <footer
      className="relative py-16 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0f172a 0%, #030014 100%)",
      }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.3), transparent)",
        }}
      />

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #4ade80, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.a
            href="/"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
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
            <span
              className="font-bold text-xl"
              style={{
                background: "linear-gradient(135deg, #4ade80, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Java Mastery
            </span>
          </motion.a>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/ankitchaurasiya1090", label: "GitHub", external: true },
              { icon: Linkedin, href: "https://www.linkedin.com/in/ankitx8874/", label: "LinkedIn", external: true },
              { icon: Mail, href: "mailto:ankitchaurasiya109@gmail.com", label: "Email", external: false },
            ].map(({ icon: SocialIcon, href, label, external }) => (
              <motion.a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                whileHover={{ y: -3, scale: 1.1 }}
                className="p-2.5 rounded-xl transition-colors duration-300"
                style={{
                  background: "rgba(74,222,128,0.05)",
                  border: "1px solid rgba(74,222,128,0.1)",
                  color: "rgba(148,163,184,0.7)",
                }}
                aria-label={label}
              >
                <SocialIcon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div
            className="flex items-center gap-1.5 text-sm font-mono"
            style={{ color: "rgba(148, 163, 184, 0.5)" }}
          >
            <span>Designed by</span>
            <span style={{ color: "#4ade80" }}>Ankit Chaurasiya</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
