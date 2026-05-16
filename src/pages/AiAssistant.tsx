import { useState, useRef, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Loader2, Sparkles, Trash2, Code2, Database, BookOpen, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { PaywallGate } from "@/components/PaywallGate";

type Msg = { role: "user" | "assistant"; content: string };

// Public Supabase URL + anon key. Hardcoded fallbacks ensure the AI Assistant
// works on any host (Vercel, Netlify, etc.) even if VITE_ env vars aren't
// injected at build time. These are public values by design.
const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  "https://tdtlfumdjiktodczphot.supabase.co";
const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkdGxmdW1kamlrdG9kY3pwaG90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1MzcwNjYsImV4cCI6MjA4MTExMzA2Nn0.8bigkNTG6NcWq_k3e7sXtfhgXpwZ7EREFewf_gp4c-Y";
const CHAT_URL = `${SUPABASE_URL}/functions/v1/chat`;

const SUGGESTIONS = [
  { icon: Code2, text: "Explain HashMap vs TreeMap", color: "#4ade80" },
  { icon: Database, text: "Write a Spring Boot REST API", color: "#22d3ee" },
  { icon: BookOpen, text: "Explain SOLID principles", color: "#a78bfa" },
  { icon: Cpu, text: "How do virtual threads work in Java 21?", color: "#f472b6" },
];

const AiAssistant = () => {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const streamChat = useCallback(async (allMessages: Msg[]) => {
    setIsLoading(true);
    let assistantSoFar = "";

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ messages: allMessages }),
      });

      if (!resp.ok || !resp.body) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to connect to AI");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantSoFar += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
                }
                return [...prev, { role: "assistant", content: assistantSoFar }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : "Something went wrong";
      setMessages((prev) => [...prev, { role: "assistant", content: `⚠️ ${errorMsg}` }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const send = async (text?: string) => {
    const content = (text || input).trim();
    if (!content || isLoading) return;
    const userMsg: Msg = { role: "user", content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    await streamChat(newMessages);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(180deg, #030014 0%, #0a0520 50%, #030014 100%)" }}>
      <Header />
      <PaywallGate title="AI Assistant" blurb="Unlock the AI tutor (plus all 15 LeetCode patterns and 30 System Design concepts) for a one-time ₹49.">
      <main className="flex-1 container max-w-4xl py-6 flex flex-col">
        {/* Title */}
        <motion.div className="text-center mb-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="h-6 w-6" style={{ color: "#4ade80" }} />
            <h1 className="text-2xl font-bold" style={{ background: "linear-gradient(135deg, #4ade80, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Java Mastery AI Assistant
            </h1>
          </div>
          <p className="text-sm" style={{ color: "rgba(148,163,184,0.7)" }}>
            Your AI-powered Java development companion — ask anything!
          </p>
        </motion.div>

        {/* Chat Area */}
        <Card className="flex-1 flex flex-col overflow-hidden border-0" style={{ background: "rgba(15,10,40,0.6)", border: "1px solid rgba(74,222,128,0.1)", minHeight: "60vh" }}>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && !isLoading && (
              <motion.div className="flex flex-col items-center justify-center h-full gap-6 py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <div className="p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(74,222,128,0.15), rgba(139,92,246,0.15))", border: "1px solid rgba(74,222,128,0.2)" }}>
                  <Bot className="h-10 w-10" style={{ color: "#4ade80" }} />
                </div>
                <p className="text-center max-w-md" style={{ color: "rgba(148,163,184,0.8)" }}>
                  Hi! I'm your Java Mastery AI. Ask me about Java, DSA, Spring Boot, system design, interviews, or any development topic!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
                  {SUGGESTIONS.map((s, i) => (
                    <motion.button
                      key={i}
                      onClick={() => send(s.text)}
                      className="flex items-center gap-3 p-3 rounded-xl text-left text-sm transition-all hover:scale-[1.02]"
                      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${s.color}33` }}
                      whileHover={{ borderColor: s.color }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <s.icon className="h-4 w-4 shrink-0" style={{ color: s.color }} />
                      <span style={{ color: "rgba(226,232,240,0.9)" }}>{s.text}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.role === "assistant" && (
                    <div className="shrink-0 mt-1 p-1.5 rounded-lg h-fit" style={{ background: "rgba(74,222,128,0.15)" }}>
                      <Bot className="h-4 w-4" style={{ color: "#4ade80" }} />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "rounded-br-md" : "rounded-bl-md"}`}
                    style={
                      msg.role === "user"
                        ? { background: "linear-gradient(135deg, rgba(74,222,128,0.2), rgba(34,211,238,0.15))", color: "#e2e8f0", border: "1px solid rgba(74,222,128,0.2)" }
                        : { background: "rgba(255,255,255,0.03)", color: "#cbd5e1", border: "1px solid rgba(255,255,255,0.05)" }
                    }
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-invert prose-sm max-w-none prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10 prose-code:text-emerald-400 prose-headings:text-emerald-300">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="shrink-0 mt-1 p-1.5 rounded-lg h-fit" style={{ background: "rgba(139,92,246,0.15)" }}>
                      <User className="h-4 w-4" style={{ color: "#a78bfa" }} />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
              <motion.div className="flex gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="p-1.5 rounded-lg h-fit" style={{ background: "rgba(74,222,128,0.15)" }}>
                  <Bot className="h-4 w-4" style={{ color: "#4ade80" }} />
                </div>
                <div className="flex items-center gap-2 px-4 py-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <Loader2 className="h-4 w-4 animate-spin" style={{ color: "#4ade80" }} />
                  <span className="text-sm" style={{ color: "rgba(148,163,184,0.6)" }}>Thinking...</span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="flex items-end gap-2">
              {messages.length > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMessages([])}
                  className="shrink-0 mb-0.5"
                  style={{ color: "rgba(148,163,184,0.5)" }}
                  title="Clear chat"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Java, DSA, Spring Boot, interviews..."
                  rows={1}
                  className="w-full resize-none rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(74,222,128,0.15)",
                    color: "#e2e8f0",
                    minHeight: "44px",
                    maxHeight: "120px",
                  }}
                />
                <Button
                  size="icon"
                  onClick={() => send()}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 bottom-1.5 h-8 w-8 rounded-lg border-0"
                  style={{
                    background: input.trim() ? "linear-gradient(135deg, #4ade80, #22d3ee)" : "rgba(255,255,255,0.05)",
                    color: input.trim() ? "#030014" : "rgba(148,163,184,0.4)",
                  }}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-center mt-2 text-xs" style={{ color: "rgba(148,163,184,0.3)" }}>
              Powered by AI • Java Mastery Development Assistant
            </p>
          </div>
        </Card>
      </main>
      </PaywallGate>
      <Footer />
    </div>
  );
};

export default AiAssistant;
