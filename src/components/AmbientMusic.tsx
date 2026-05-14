import { useEffect, useRef, useState, useCallback } from "react";
import { Music, X, Search, Play, Pause, SkipBack, SkipForward, Loader2, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Hls from "hls.js";

type Engine = "gaama" | "seevn" | "hunjama" | "mtmusic" | "wunk";
type Song = { id: string; title: string; img: string };

const API = "https://musicapi.x007.workers.dev";

const ENGINE_LABELS: Record<Engine, string> = {
  gaama: "Gaama",
  seevn: "Seevn",
  hunjama: "Hunjama",
  mtmusic: "MTMusic",
  wunk: "Wunk",
};

export const AmbientMusic = () => {
  const [open, setOpen] = useState(false);
  const [engine, setEngine] = useState<Engine>("gaama");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Song[]>([]);
  const [searching, setSearching] = useState(false);
  const [current, setCurrent] = useState<Song | null>(null);
  const [loadingSong, setLoadingSong] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  // External event from header button
  useEffect(() => {
    const h = () => setOpen((o) => !o);
    window.addEventListener("ambient-music:toggle", h);
    return () => window.removeEventListener("ambient-music:toggle", h);
  }, []);

  // Audio element
  useEffect(() => {
    const a = new Audio();
    a.crossOrigin = "anonymous";
    a.volume = volume;
    audioRef.current = a;
    const onTime = () => setProgress(a.currentTime);
    const onDur = () => setDuration(a.duration || 0);
    const onEnd = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onDur);
    a.addEventListener("ended", onEnd);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    return () => {
      a.pause();
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const search = useCallback(async () => {
    if (!query.trim()) return;
    setSearching(true);
    try {
      const r = await fetch(`${API}/search?q=${encodeURIComponent(query)}&searchEngine=${engine}`);
      const j = await r.json();
      console.log("[music] search response", j);
      // API may return { response: [...] } or { data: [...] } or an array directly
      const raw: any[] = Array.isArray(j)
        ? j
        : Array.isArray(j?.response)
        ? j.response
        : Array.isArray(j?.data)
        ? j.data
        : Array.isArray(j?.results)
        ? j.results
        : [];
      const normalized: Song[] = raw
        .map((it: any) => ({
          id: String(it?.id ?? it?.song_id ?? it?.songId ?? it?.url ?? ""),
          title: String(it?.title ?? it?.name ?? it?.song ?? "Unknown"),
          img: String(it?.img ?? it?.image ?? it?.thumbnail ?? it?.cover ?? ""),
        }))
        .filter((s) => s.id);
      setResults(normalized);
    } catch (e) {
      console.error("[music] search failed", e);
      setResults([]);
    } finally {
      setSearching(false);
    }
  }, [query, engine]);

  const playSong = useCallback(async (song: Song) => {
    setCurrent(song);
    setLoadingSong(true);
    setProgress(0);
    setDuration(0);
    try {
      const r = await fetch(`${API}/fetch?id=${song.id}`);
      const j = await r.json();
      console.log("[music] fetch response", j);
      const url: string = typeof j === "string" ? j : (j?.response ?? j?.data ?? j?.url ?? "");
      if (!url) throw new Error("No stream URL");
      const a = audioRef.current;
      if (!a) return;
      hlsRef.current?.destroy();
      hlsRef.current = null;
      a.pause();
      if (url.endsWith(".m3u8") && Hls.isSupported()) {
        const hls = new Hls();
        hlsRef.current = hls;
        hls.loadSource(url);
        hls.attachMedia(a);
        hls.on(Hls.Events.MANIFEST_PARSED, () => a.play().catch(() => {}));
      } else {
        a.src = url;
        await a.play().catch(() => {});
      }
    } catch (e) {
      console.error("Play error", e);
    } finally {
      setLoadingSong(false);
    }
  }, []);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a || !current) return;
    if (a.paused) a.play(); else a.pause();
  };

  const skip = (dir: 1 | -1) => {
    if (!current) return;
    const idx = results.findIndex((s) => s.id === current.id);
    const next = results[idx + dir];
    if (next) playSong(next);
  };

  const seek = (v: number) => {
    if (audioRef.current) audioRef.current.currentTime = v;
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 transition-all hover:scale-110"
        aria-label="Open music player"
        title="Music"
      >
        <motion.div animate={playing ? { rotate: 360 } : {}} transition={playing ? { duration: 6, repeat: Infinity, ease: "linear" } : {}}>
          <Music className="h-5 w-5" />
        </motion.div>
        {playing && <span className="absolute inset-0 rounded-full border-2 border-blue-300/50 animate-ping" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-[380px] h-[640px] max-h-[85vh] rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: "linear-gradient(160deg, #0b0118 0%, #150829 50%, #1a0a3a 100%)",
              border: "1px solid rgba(139,92,246,0.3)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(139,92,246,0.25)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                  <Music className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Music Player</div>
                  <div className="text-[10px] text-white/50">Search & stream HQ music</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 text-white/70">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search */}
            <div className="px-4 pt-3 pb-2 space-y-2">
              <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2 border border-white/10 focus-within:border-purple-400/60">
                <Search className="h-4 w-4 text-white/50" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && search()}
                  placeholder="Search songs..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
                />
                <button onClick={search} className="text-xs text-purple-300 hover:text-purple-200 font-medium">
                  Go
                </button>
              </div>
              <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
                {(["gaama", "seevn", "hunjama", "mtmusic", "wunk"] as Engine[]).map((e) => (
                  <button
                    key={e}
                    onClick={() => setEngine(e)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all ${
                      engine === e
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                        : "bg-white/5 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {ENGINE_LABELS[e]}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
              {searching && (
                <div className="flex items-center justify-center py-10 text-white/60 text-sm gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Searching...
                </div>
              )}
              {!searching && results.length === 0 && (
                <div className="text-center py-10 text-white/40 text-xs">
                  Search for any song to start streaming
                </div>
              )}
              {!searching &&
                results.map((s) => (
                  <motion.button
                    key={s.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => playSong(s)}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-all ${
                      current?.id === s.id ? "bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-purple-400/30" : "hover:bg-white/5"
                    }`}
                  >
                    <img src={s.img} alt="" className="w-10 h-10 rounded-lg object-cover bg-white/10" onError={(e) => ((e.target as HTMLImageElement).style.visibility = "hidden")} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white truncate" dangerouslySetInnerHTML={{ __html: s.title }} />
                      <div className="text-[10px] text-white/40">{ENGINE_LABELS[engine]}</div>
                    </div>
                    {current?.id === s.id && loadingSong ? (
                      <Loader2 className="h-4 w-4 animate-spin text-purple-300" />
                    ) : current?.id === s.id && playing ? (
                      <div className="flex items-end gap-0.5 h-4">
                        {[0, 1, 2].map((i) => (
                          <motion.span key={i} className="w-0.5 bg-purple-400 rounded-full" animate={{ height: ["30%", "100%", "30%"] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
                        ))}
                      </div>
                    ) : (
                      <Play className="h-3.5 w-3.5 text-white/50" />
                    )}
                  </motion.button>
                ))}
            </div>

            {/* Player */}
            {current && (
              <div className="border-t border-white/10 p-4 bg-black/30 backdrop-blur space-y-2">
                <div className="flex items-center gap-3">
                  <img src={current.img} alt="" className="w-12 h-12 rounded-lg object-cover bg-white/10" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white truncate" dangerouslySetInnerHTML={{ __html: current.title }} />
                    <div className="text-[10px] text-white/50">{fmt(progress)} / {fmt(duration)}</div>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  value={progress}
                  onChange={(e) => seek(Number(e.target.value))}
                  className="w-full h-1 accent-purple-500"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 flex-1">
                    <Volume2 className="h-3 w-3 text-white/50" />
                    <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-16 h-1 accent-purple-500" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => skip(-1)} className="p-1.5 rounded-full hover:bg-white/10 text-white"><SkipBack className="h-4 w-4" /></button>
                    <button onClick={togglePlay} className="p-2.5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/40 hover:scale-105 transition">
                      {loadingSong ? <Loader2 className="h-4 w-4 animate-spin" /> : playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button onClick={() => skip(1)} className="p-1.5 rounded-full hover:bg-white/10 text-white"><SkipForward className="h-4 w-4" /></button>
                  </div>
                  <div className="flex-1" />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
