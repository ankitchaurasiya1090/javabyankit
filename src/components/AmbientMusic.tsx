import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Ambient pad music via Web Audio API.
 * Auto-starts on the first user gesture (scroll/click/keydown/touch),
 * because browsers block audio without one. Also listens for a global
 * `ambient-music:toggle` event so other UI (e.g. header button) can toggle it.
 */
export const AmbientMusic = () => {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const startedRef = useRef(false);

  const start = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 4);
    master.connect(ctx.destination);
    masterRef.current = master;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.6;
    filter.connect(master);

    const freqs = [110, 130.81, 164.81, 220, 246.94];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = (i - 2) * 6;
      g.gain.value = 0.18;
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
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    setTimeout(() => {
      nodesRef.current.forEach((n) => { try { n.stop(); } catch { /* noop */ } });
      nodesRef.current = [];
      try { ctx.close(); } catch { /* noop */ }
      ctxRef.current = null;
      masterRef.current = null;
      startedRef.current = false;
    }, 1300);
    setPlaying(false);
  };

  const toggle = () => (playing ? stop() : start());

  // Auto-start on first user gesture (scroll, click, keydown, touch).
  useEffect(() => {
    const onGesture = () => {
      if (!startedRef.current) start();
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener("scroll", onGesture);
      window.removeEventListener("click", onGesture);
      window.removeEventListener("keydown", onGesture);
      window.removeEventListener("touchstart", onGesture);
    };
    window.addEventListener("scroll", onGesture, { passive: true });
    window.addEventListener("click", onGesture);
    window.addEventListener("keydown", onGesture);
    window.addEventListener("touchstart", onGesture, { passive: true });
    return cleanup;
  }, []);

  // External toggle from header button etc.
  useEffect(() => {
    const handler = () => toggle();
    window.addEventListener("ambient-music:toggle", handler);
    return () => window.removeEventListener("ambient-music:toggle", handler);
  });

  useEffect(() => () => { try { ctxRef.current?.close(); } catch { /* noop */ } }, []);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, type: "spring" }}
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 transition-all hover:scale-110"
      aria-label={playing ? "Stop ambient music" : "Play ambient music"}
      title={playing ? "Stop ambient music" : "Play ambient music"}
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
  );
};
