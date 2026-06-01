import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, Loader2, Sparkles, ShieldCheck, User as UserIcon,
  Mail, Lock, Phone, Camera, LogIn, UserPlus, AlertTriangle,
} from "lucide-react";

const ADMIN_EMAIL = "ankitchaurasiya109@gmail.com";

const signInSchema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Min 6 characters").max(72),
});

const signUpSchema = signInSchema.extend({
  fullName: z.string().trim().min(2, "Tell us your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number"),
});

type Mode = "choose" | "user" | "admin";
type Tab = "signin" | "signup";

const Auth = () => {
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [params, setParams] = useSearchParams();
  const initialMode = (params.get("as") as Mode) || "choose";
  const [mode, setMode] = useState<Mode>(initialMode);
  const [tab, setTab] = useState<Tab>("signin");
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  useEffect(() => {
    if (mode === "choose") setParams({}, { replace: true });
    else setParams({ as: mode }, { replace: true });
  }, [mode, setParams]);

  const handleFile = (f: File | null) => {
    setAvatarFile(f);
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setAvatarPreview(f ? URL.createObjectURL(f) : null);
  };

  const uploadAvatar = async (userId: string): Promise<string | null> => {
    if (!avatarFile) return null;
    const ext = avatarFile.name.split(".").pop() || "jpg";
    const path = `${userId}/avatar-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("avatars").upload(path, avatarFile, { upsert: true });
    if (error) return null;
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = signInSchema.safeParse({ email, password });
    if (!r.success) {
      toast({ title: "Check your details", description: r.error.errors[0].message, variant: "destructive" });
      return;
    }
    if (mode === "admin" && email.trim().toLowerCase() !== ADMIN_EMAIL) {
      toast({
        title: "Admin access only",
        description: `Only ${ADMIN_EMAIL} can sign in as admin.`,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const { error } = await signIn(email.trim(), password);
    setLoading(false);
    if (error) {
      toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Welcome back!", description: mode === "admin" ? "Loading admin console…" : "You're signed in." });
    navigate(mode === "admin" ? "/admin" : "/");
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = signUpSchema.safeParse({ email, password, fullName, phone });
    if (!r.success) {
      toast({ title: "Check your details", description: r.error.errors[0].message, variant: "destructive" });
      return;
    }
    setLoading(true);
    const redirectUrl = `${window.location.origin}/`;
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: { full_name: fullName.trim(), phone: phone.trim() },
      },
    });
    if (error || !data.user) {
      setLoading(false);
      toast({ title: "Sign up failed", description: error?.message || "Try again", variant: "destructive" });
      return;
    }
    // Upload avatar (best-effort, requires session — supabase signUp auto signs in if confirmations are off)
    const url = await uploadAvatar(data.user.id);
    if (url) {
      await supabase.from("profiles").update({ avatar_url: url, full_name: fullName.trim(), phone: phone.trim() }).eq("user_id", data.user.id);
      await supabase.auth.updateUser({ data: { avatar_url: url } });
    }
    setLoading(false);
    toast({ title: "Account created!", description: "Check your email if confirmation is required." });
    navigate("/");
  };

  // ====== CHOOSE MODE ======
  if (mode === "choose") {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4" style={{ background: "#030014" }}>
        <BackgroundFx />
        <div className="relative z-10 w-full max-w-5xl">
          <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200 text-[11px] uppercase tracking-widest font-bold mb-4">
              <Sparkles className="w-3 h-3" /> Welcome to Java Mastery
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              How would you like to <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">sign in</span>?
            </h1>
            <p className="text-white/60 mt-3 max-w-lg mx-auto">Choose your access lane. Admins manage payments, users access learning content.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            <ChoiceCard
              icon={<UserIcon className="w-7 h-7" />}
              title="Sign in as User"
              subtitle="Learn Java, DSA, System Design and unlock Pro content."
              accent="from-cyan-500/30 to-emerald-400/20"
              ring="ring-cyan-400/30"
              onClick={() => { setMode("user"); setTab("signin"); }}
              delay={0.1}
            />
            <ChoiceCard
              icon={<ShieldCheck className="w-7 h-7" />}
              title="Sign in as Admin"
              subtitle={`Restricted to ${ADMIN_EMAIL}. Approve or reject paid unlocks.`}
              accent="from-fuchsia-500/30 to-amber-400/20"
              ring="ring-fuchsia-400/30"
              onClick={() => { setMode("admin"); setTab("signin"); }}
              delay={0.2}
            />
          </div>
        </div>
      </div>
    );
  }

  // ====== FORM MODE ======
  const isAdmin = mode === "admin";
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-10" style={{ background: "#030014" }}>
      <BackgroundFx />
      <div className="relative z-10 w-full max-w-md">
        <button onClick={() => setMode("choose")} className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6">
          <ArrowLeft className="h-4 w-4" /> Change role
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode + tab}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl p-7 overflow-hidden"
          >
            <div className={`absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-40 bg-gradient-to-br ${isAdmin ? "from-fuchsia-500 to-amber-400" : "from-cyan-400 to-emerald-400"}`} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isAdmin ? "bg-fuchsia-500/20 text-fuchsia-200" : "bg-cyan-500/20 text-cyan-200"}`}>
                  {isAdmin ? <ShieldCheck className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-white/40">{isAdmin ? "Admin Portal" : "Learner Portal"}</div>
                  <h2 className="text-xl font-black text-white">{tab === "signin" ? "Welcome back" : "Create your account"}</h2>
                </div>
              </div>

              {isAdmin && (
                <div className="mb-5 rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-100 text-xs px-3 py-2 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>Admin access is restricted to <b>{ADMIN_EMAIL}</b>. Any other email will be rejected.</span>
                </div>
              )}

              {!isAdmin && (
                <div className="flex gap-1 p-1 rounded-xl bg-black/30 border border-white/10 mb-5">
                  {(["signin", "signup"] as Tab[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        tab === t ? "bg-white/10 text-white shadow-inner" : "text-white/50 hover:text-white"
                      }`}
                    >
                      {t === "signin" ? <span className="inline-flex items-center gap-1.5"><LogIn className="w-3.5 h-3.5" /> Sign In</span>
                                       : <span className="inline-flex items-center gap-1.5"><UserPlus className="w-3.5 h-3.5" /> Sign Up</span>}
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={tab === "signin" ? handleSignIn : handleSignUp} className="space-y-4">
                {tab === "signup" && (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/20 bg-white/5 flex items-center justify-center overflow-hidden">
                          {avatarPreview ? (
                            <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
                          ) : (
                            <Camera className="w-5 h-5 text-white/40" />
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center shadow-lg"
                          aria-label="Upload photo"
                        >
                          <Camera className="w-3.5 h-3.5" />
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
                      </div>
                      <div className="text-xs text-white/50">
                        Upload a profile photo<br />
                        <span className="text-white/30">JPG/PNG · optional</span>
                      </div>
                    </div>

                    <Field label="Full name" icon={<UserIcon className="w-4 h-4" />}>
                      <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ankit Chaurasiya" disabled={loading}
                        className="bg-black/40 border-white/10 text-white placeholder:text-white/30" />
                    </Field>
                    <Field label="Mobile number" icon={<Phone className="w-4 h-4" />}>
                      <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98xxxxxx21" disabled={loading}
                        className="bg-black/40 border-white/10 text-white placeholder:text-white/30" />
                    </Field>
                  </>
                )}

                <Field label="Email" icon={<Mail className="w-4 h-4" />}>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" disabled={loading}
                    className="bg-black/40 border-white/10 text-white placeholder:text-white/30" />
                </Field>
                <Field label="Password" icon={<Lock className="w-4 h-4" />}>
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" disabled={loading}
                    className="bg-black/40 border-white/10 text-white placeholder:text-white/30" />
                </Field>

                <Button
                  type="submit"
                  disabled={loading}
                  className={`w-full h-11 text-sm font-bold text-black ${
                    isAdmin
                      ? "bg-gradient-to-r from-fuchsia-400 to-amber-300 hover:from-fuchsia-300 hover:to-amber-200"
                      : "bg-gradient-to-r from-cyan-300 to-emerald-300 hover:from-cyan-200 hover:to-emerald-200"
                  }`}
                >
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {tab === "signin"
                    ? isAdmin ? "Enter Admin Console" : "Sign In"
                    : "Create Account"}
                </Button>

                {!isAdmin && tab === "signin" && (
                  <p className="text-center text-xs text-white/40">
                    New here? <button type="button" onClick={() => setTab("signup")} className="text-cyan-300 hover:underline">Create an account</button>
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ====== sub-components ======

const Field = ({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="text-[11px] uppercase tracking-widest font-bold text-white/50 flex items-center gap-1.5">
      <span className="text-white/40">{icon}</span>{label}
    </Label>
    {children}
  </div>
);

const ChoiceCard = ({
  icon, title, subtitle, accent, ring, onClick, delay,
}: { icon: React.ReactNode; title: string; subtitle: string; accent: string; ring: string; onClick: () => void; delay: number }) => (
  <motion.button
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -6, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`group relative text-left rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 overflow-hidden hover:bg-white/[0.06] hover:ring-2 ${ring} transition-all`}
  >
    <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-60 bg-gradient-to-br ${accent}`} />
    <div className="relative">
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accent} text-white flex items-center justify-center mb-5 shadow-lg`}>
        {icon}
      </div>
      <h3 className="text-2xl font-black text-white mb-2">{title}</h3>
      <p className="text-sm text-white/60 leading-relaxed">{subtitle}</p>
      <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-white/70 group-hover:text-white">
        Continue <span className="transition-transform group-hover:translate-x-1">→</span>
      </div>
    </div>
  </motion.button>
);

const BackgroundFx = () => (
  <>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,40,200,0.18),transparent_55%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(20,180,200,0.12),transparent_55%)]" />
    <motion.div
      className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-fuchsia-600/20 blur-3xl"
      animate={{ x: [0, 30, 0], y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl"
      animate={{ x: [0, -30, 0], y: [0, -20, 0] }} transition={{ duration: 12, repeat: Infinity }}
    />
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
      backgroundSize: "40px 40px",
    }} />
  </>
);

export default Auth;
