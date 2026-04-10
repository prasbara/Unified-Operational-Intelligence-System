"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  Loader2, 
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Sun,
  Moon
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";
import { Logo } from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const { login, settings, updateSettings } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"default" | "loading" | "success" | "error">("default");
  const [errorMessage, setErrorMessage] = useState("");
  const isDark = settings.theme === "dark";
  
  // Hydration fix for random particles
  const [isClient, setIsClient] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    setIsClient(true);
    const p = [...Array(12)].map((_, i) => ({
      x: `${Math.random() * 100}%`,
      duration: 5 + Math.random() * 8,
      delay: Math.random() * 5
    }));
    setParticles(p);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading" || status === "success") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      if (email.length < 3 || password.length < 3) {
        throw new Error("Invalid credentials. Please enter a valid enterprise ID.");
      }

      const success = await login(email);
      if (success) {
        setStatus("success");
        setTimeout(() => {
          router.push("/dashboard");
        }, 1200);
      }
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Authentication Failed. System denied access.");
      setTimeout(() => setStatus("default"), 3000);
    }
  };

  const toggleTheme = () => {
    updateSettings({ theme: isDark ? "light" : "dark" });
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col md:flex-row overflow-hidden font-sans transition-colors duration-500">
      {/* Left Panel: Branding & Abstract Flow */}
      <div className="hidden md:flex flex-1 relative flex-col justify-between p-20 bg-surface border-r border-panel-border overflow-hidden transition-colors duration-500">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(var(--panel-border)_1px,transparent_1px)] [background-size:32px_32px] opacity-40 transition-colors" />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 15, repeat: Infinity }}
            className={`absolute -top-1/4 -left-1/4 w-[800px] h-[800px] blur-[120px] rounded-full transition-colors ${isDark ? 'bg-accent/5' : 'bg-accent/10'}`} 
          />
          
          {isClient && particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-accent/20 rounded-full"
              initial={{ y: "110%", x: p.x, opacity: 0 }}
              animate={{ y: "-10%", opacity: [0, 0.6, 0] }}
              transition={{ 
                duration: p.duration, 
                repeat: Infinity, 
                delay: p.delay,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-32"
          >
            <div className="p-2 bg-accent rounded-xl shadow-lg shadow-accent/20">
               <Logo variant="static" size={32} className="invert brightness-0" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase transition-colors">UOIS</span>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="max-w-md"
          >
            <h1 className="text-6xl font-black leading-[1.1] tracking-tighter mb-8 transition-colors">
              Enterprise <br />
              <span className="text-accent">Decision Intelligence</span>
            </h1>
            <p className="text-text-secondary text-xl font-medium transition-colors">
              A calm, human-centered workspace for strategic operational synthesis.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-text-secondary/40">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse transition-colors" />
             <span>System Ready</span>
           </div>
           <div className="w-1.5 h-1.5 bg-text-secondary/20 rounded-full transition-colors" />
           <span>Indigo Core 4.0</span>
        </div>
      </div>

      {/* Right Panel: Primary Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background relative z-10 transition-colors duration-500">
        {/* Mobile Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="absolute top-8 right-8 p-3 rounded-full bg-surface border border-panel-border text-text-secondary transition-all hover:text-accent"
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div key="moon" initial={{ opacity: 0, rotate: -45 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 45 }}>
                <Moon size={20} />
              </motion.div>
            ) : (
              <motion.div key="sun" initial={{ opacity: 0, rotate: -45 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 45 }}>
                <Sun size={20} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <div className="w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-12 text-center md:text-left">
              <h2 className="text-3xl font-black tracking-tight mb-3 text-text-primary transition-colors">Sign In</h2>
              <p className="text-text-secondary text-sm font-medium uppercase tracking-widest transition-colors">Authorized Personnel Only</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-text-secondary/60 ml-1 transition-colors">Corporate Identity</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none group-focus-within:text-accent transition-colors">
                    <Mail size={18} className="text-text-secondary/40 transition-colors" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter enterprise email"
                    className="block w-full bg-surface border border-panel-border rounded-[20px] py-4 pl-14 pr-4 transition-all focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent text-text-primary placeholder:text-text-secondary/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[10px] uppercase font-black tracking-widest text-text-secondary/60 transition-colors">Security Key</label>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none group-focus-within:text-accent transition-colors">
                    <Lock size={18} className="text-text-secondary/40 transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security password"
                    className="block w-full bg-surface border border-panel-border rounded-[20px] py-4 pl-14 pr-4 transition-all focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent text-text-primary placeholder:text-text-secondary/30"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status === "error" && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 text-warning bg-warning/5 p-4 rounded-2xl border border-warning/10 transition-colors"
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    <span className="text-xs font-bold leading-snug">{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`
                  w-full font-black py-5 rounded-[20px] transition-all flex items-center justify-center gap-3 relative overflow-hidden group active:scale-95
                  ${status === "success" ? "bg-success text-accent-foreground shadow-lg shadow-success/10" : 
                    status === "error" ? "bg-text-primary text-background" :
                    "bg-accent hover:opacity-90 text-accent-foreground shadow-xl shadow-accent/10"}
                `}
              >
                <div className="relative z-10 flex items-center gap-3 lowercase tracking-tight">
                  {status === "loading" ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span className="font-bold">authenticating...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle2 size={20} />
                      <span className="font-bold">access granted</span>
                    </>
                  ) : (
                    <>
                      <span className="font-bold">Sign In to Workspace</span>
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>

              <div className="flex items-center gap-4 py-2">
                 <div className="h-px bg-panel-border flex-1 transition-colors" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-text-secondary/20 transition-colors">Enterprise SSO</span>
                 <div className="h-px bg-panel-border flex-1 transition-colors" />
              </div>

              <button
                type="button"
                className="w-full bg-surface border border-panel-border hover:bg-surface-muted text-text-secondary font-bold py-4 rounded-[20px] text-[10px] uppercase tracking-widest transition-all shadow-sm"
              >
                Continue with Corporate Identity
              </button>
            </form>

            <div className="mt-20 text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-[10px] font-black text-text-secondary/40 uppercase tracking-[0.2em] transition-colors">
                <ShieldCheck size={14} className="text-accent/60" /> 
                Secure BI Tunnel Active
              </div>
              <p className="text-[9px] text-text-secondary/30 font-medium max-w-[240px] mx-auto leading-relaxed transition-colors">
                By entering, you agree to the enterprise data processing policy for operational intelligence mapping.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
