import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Generates calming ambient pad music in-browser via Web Audio API.
 * No external file, no licensing issues. Auto-prompts user once
 * (browsers require a gesture before audio can play).
 */
export const AmbientMusic = () => {
  const [playing, setPlaying] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);

  const start = () => {
    if (playing) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 4);
    master.connect(ctx.destination);
    masterRef.current = master;

    // Soft reverb-ish low-pass
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.6;
    filter.connect(master);

    // Calming chord: A minor pad (A2, C3, E3, A3, B3) with slight detune
    const freqs = [110, 130.81, 164.81, 220, 246.94];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = (i - 2) * 6;
      g.gain.value = 0.18;
      // Slow LFO for breathing motion
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.06 + i * 0.02;
      lfoGain.gain.value = 0.06;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      lfo.start();
      osc.connect(g);
      g.connect(filter);
      osc.start();
      nodesRef.current.push(osc, lfo);
    });

    setPlaying(true);
    setDismissed(true);
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
    setTimeout(() => {
      nodesRef.current.forEach((n) => {
        try { n.stop(); } catch { /* noop */ }
      });
      nodesRef.current = [];
      ctx.close();
      ctxRef.current = null;
      masterRef.current = null;
    }, 1600);
    setPlaying(false);
  };

  useEffect(() => () => { try { ctxRef.current?.close(); } catch { /* noop */ } }, []);

  return (
    <>
      {/* Welcome prompt (until user starts or dismisses) */}
      <AnimatePresence>
        {!dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-sm"
          >
            <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/95 to-indigo-950/95 backdrop-blur-xl p-4 shadow-2xl shadow-blue-500/20 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                <Music className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">Calming focus mode</p>
                <p className="text-xs text-blue-200/70">Play ambient sounds while you learn</p>
              </div>
              <button
                onClick={start}
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold hover:shadow-lg hover:shadow-blue-500/40 transition-all"
              >
                Play
              </button>
              <button
                onClick={() => setDismissed(true)}
                className="text-blue-200/60 hover:text-white text-xs px-2"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        onClick={playing ? stop : start}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 transition-all hover:scale-110"
        aria-label={playing ? "Stop ambient music" : "Play ambient music"}
        title={playing ? "Stop ambient music" : "Play calming music"}
      >
        <motion.div
          animate={playing ? { rotate: 360 } : {}}
          transition={playing ? { duration: 8, repeat: Infinity, ease: "linear" } : {}}
        >
          {playing ? <VolumeX className="h-5 w-5" /> : <Music className="h-5 w-5" />}
        </motion.div>
        {playing && (
          <span className="absolute inset-0 rounded-full border-2 border-blue-300/50 animate-ping" />
        )}
      </motion.button>
    </>
  );
};
