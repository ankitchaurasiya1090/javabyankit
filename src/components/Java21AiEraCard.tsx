import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Rocket, Calendar, Sparkles, ArrowRight } from "lucide-react";
import { Java21AiEra } from "./Java21AiEra";

export const Java21AiEraCard = () => {
  const [open, setOpen] = useState(false);
  return (
    <section className="relative py-16 sm:py-20 px-4 overflow-hidden" style={{ background: "#030014" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-[420px] h-[420px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-[420px] h-[420px] bg-violet-600/10 rounded-full blur-[120px]" />
      </div>
      <div className="relative max-w-5xl mx-auto">
        <motion.button
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.4 }}
          className="group w-full text-left rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-white/10 bg-gradient-to-br from-indigo-500/[0.08] via-blue-500/[0.05] to-violet-500/[0.08] backdrop-blur-xl hover:border-indigo-400/40 transition-colors"
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gradient-to-br from-blue-500/30 to-violet-500/30 blur-3xl group-hover:scale-110 transition-transform duration-700" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-6">
            <div className="shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Rocket className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-indigo-300/80 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> Survival Guide
                </span>
                <span className="text-[10px] tracking-widest uppercase text-white/40 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> 30-Day Plan
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                Java 21 × <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">AI Era</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/60 max-w-2xl">
                Virtual Threads, Sealed Classes, LangChain4j, Spring AI + a 4-week skill-compounding roadmap for staying relevant as AI reshapes backend engineering.
              </p>
            </div>
            <div className="shrink-0">
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow">
                Open Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-6xl w-[95vw] max-h-[90vh] overflow-y-auto p-0 bg-[#030014] border-white/10">
          <DialogHeader className="px-6 pt-6">
            <DialogTitle className="text-2xl sm:text-3xl font-black text-white">
              Java 21 × AI Era — Survival Guide
            </DialogTitle>
          </DialogHeader>
          <Java21AiEra />
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Java21AiEraCard;
