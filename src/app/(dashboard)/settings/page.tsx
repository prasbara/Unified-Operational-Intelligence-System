"use client";

import React, { useState } from "react";
import { useAuth } from "@/components/auth/AuthContext";
import { 
  User, 
  Settings as SettingsIcon, 
  BrainCircuit, 
  ShieldCheck, 
  Save, 
  Loader2, 
  CheckCircle2,
  ChevronRight,
  Monitor,
  Bell,
  Clock,
  Eye,
  Zap,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPage() {
  const { user, settings, updateSettings } = useAuth();
  const [activeCategory, setActiveCategory] = useState<"account" | "system" | "ai" | "security">("account");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Local state for the form
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    theme: settings.theme,
    verbosity: settings.verbosity,
    refreshInterval: settings.refreshInterval,
    aiStrictness: settings.aiStrictness,
    modules: settings.modules,
    security: settings.security
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    updateSettings({
      theme: formData.theme,
      verbosity: formData.verbosity,
      refreshInterval: formData.refreshInterval,
      aiStrictness: formData.aiStrictness,
      modules: formData.modules,
      security: formData.security
    });

    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const categories = [
    { id: "account", label: "Account Settings", icon: User },
    { id: "system", label: "System Preferences", icon: Monitor },
    { id: "ai", label: "AI Behavior", icon: BrainCircuit },
    { id: "security", label: "Security & Logs", icon: Lock },
  ];

  return (
    <div className="flex flex-col h-full gap-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-panel-border pb-8 transition-colors">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tight mb-2 text-text-primary transition-colors">Enterprise Settings</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-widest transition-colors">Administrative Control Panel & System Preferences</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-3 px-8 py-4 bg-accent hover:opacity-90 disabled:opacity-50 text-accent-foreground rounded-2xl font-black shadow-xl shadow-accent/10 active:scale-95 transition-all min-w-[180px] justify-center"
        >
          {isSaving ? (
            <Loader2 className="animate-spin" size={20} />
          ) : saveSuccess ? (
            <CheckCircle2 size={20} />
          ) : (
            <Save size={20} />
          )}
          <span className="uppercase tracking-[0.2em] text-[10px] font-black">
            {isSaving ? "Saving..." : saveSuccess ? "Changes Saved" : "Save Changes"}
          </span>
        </button>
      </div>

      <div className="flex flex-1 gap-12 min-h-0 pb-10">
        {/* Left: Category Selector */}
        <div className="w-64 space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group border ${
                activeCategory === cat.id 
                  ? "bg-surface-muted border-accent/20 shadow-inner" 
                  : "hover:bg-surface-muted/50 border-transparent"
              }`}
            >
              <div className="flex items-center gap-4">
                <cat.icon className={activeCategory === cat.id ? "text-accent" : "text-text-secondary/40"} size={20} />
                <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${activeCategory === cat.id ? "text-text-primary" : "text-text-secondary"}`}>
                  {cat.label}
                </span>
              </div>
              <ChevronRight size={14} className={`transition-all ${activeCategory === cat.id ? "text-accent" : "text-text-secondary/20 opacity-0 group-hover:opacity-100"}`} />
            </button>
          ))}
        </div>

        {/* Right: Content Area */}
        <div className="flex-1 bg-surface-muted/30 border border-panel-border rounded-[32px] p-10 overflow-y-auto transition-colors">
          <AnimatePresence mode="wait">
            {activeCategory === "account" && (
              <motion.div
                key="account"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-3 text-text-primary">
                    <User className="text-accent" /> Account Identity
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-widest text-text-secondary transition-colors">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-surface border border-panel-border rounded-xl p-4 text-sm font-bold text-text-primary focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase font-black tracking-widest text-text-secondary transition-colors">Email Address</label>
                       <input 
                        type="email" 
                        value={formData.email}
                        readOnly
                        className="w-full bg-surface-muted border border-panel-border rounded-xl p-4 text-sm font-bold text-text-secondary cursor-not-allowed outline-none transition-all"
                       />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-panel-border transition-colors" />

                <div className="space-y-6">
                   <h3 className="text-xl font-bold flex items-center gap-3 text-text-primary">
                    <ShieldCheck className="text-accent" /> Security Override
                  </h3>
                  <div className="space-y-4">
                     <div className="space-y-2 max-w-md">
                        <label className="text-[10px] uppercase font-black tracking-widest text-text-secondary transition-colors">Current Role</label>
                        <div className="p-4 bg-accent/5 border border-accent/10 rounded-xl text-xs font-bold text-accent transition-colors">
                          {user?.role}
                        </div>
                     </div>
                     <button className="text-[10px] uppercase font-black tracking-widest text-text-secondary hover:text-text-primary underline underline-offset-4 transition-colors">
                        Change System Password
                     </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeCategory === "system" && (
              <motion.div
                key="system"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-10"
              >
                <div className="space-y-6">
                   <h3 className="text-xl font-bold flex items-center gap-3 text-text-primary transition-colors">
                    <Monitor className="text-accent" /> Experience Preferences
                  </h3>
                  <div className="grid gap-6">
                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="space-y-1">
                          <p className="text-sm font-bold text-text-primary transition-colors">Intelligence Verbosity</p>
                          <p className="text-xs text-text-secondary transition-colors">Level of detail in AI-generated synopses.</p>
                       </div>
                       <div className="flex bg-surface-muted p-1 rounded-lg border border-panel-border transition-colors">
                          {["low", "medium", "high"].map((v) => (
                            <button
                              key={v}
                              onClick={() => setFormData({...formData, verbosity: v as any})}
                              className={`px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${formData.verbosity === v ? 'bg-accent text-accent-foreground shadow-sm' : 'text-text-secondary hover:text-text-primary transition-colors'}`}
                            >
                              {v}
                            </button>
                          ))}
                       </div>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="space-y-1">
                          <p className="text-sm font-bold text-text-primary transition-colors">Data Refresh Interval</p>
                          <p className="text-xs text-text-secondary transition-colors">Global sync frequency in seconds.</p>
                       </div>
                       <input 
                        type="range" min="10" max="300" 
                        value={formData.refreshInterval}
                        onChange={(e) => setFormData({...formData, refreshInterval: parseInt(e.target.value)})}
                        className="w-48 accent-accent"
                       />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeCategory === "ai" && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-10"
              >
                <div className="space-y-6">
                   <h3 className="text-xl font-bold flex items-center gap-3 text-text-primary transition-colors">
                    <BrainCircuit className="text-accent" /> AI Governance & Logic
                  </h3>
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="flex items-center gap-4">
                         <div className={`p-2 rounded-lg transition-colors ${formData.modules.finance ? 'bg-accent/10 text-accent' : 'bg-surface-muted text-text-secondary/40 transition-colors'}`}>
                           <Zap size={20} />
                         </div>
                         <div>
                            <p className="text-sm font-bold text-text-primary transition-colors">Financial AI Engine</p>
                            <p className="text-xs text-text-secondary transition-colors">Enable predictive cashflow and anomaly logic.</p>
                         </div>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={formData.modules.finance}
                        onChange={(e) => setFormData({...formData, modules: {...formData.modules, finance: e.target.checked}})}
                        className="w-5 h-5 accent-accent" 
                       />
                    </div>

                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="flex items-center gap-4 transition-colors">
                         <div className={`p-2 rounded-lg transition-colors ${formData.modules.workforce ? 'bg-success/10 text-success' : 'bg-surface-muted text-text-secondary/40 transition-colors'}`}>
                           <Zap size={20} />
                         </div>
                         <div>
                            <p className="text-sm font-bold text-text-primary transition-colors">Workforce AI Optimization</p>
                            <p className="text-xs text-text-secondary transition-colors">Enable sentiment and shift optimization engine.</p>
                         </div>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={formData.modules.workforce}
                        onChange={(e) => setFormData({...formData, modules: {...formData.modules, workforce: e.target.checked}})}
                        className="w-5 h-5 accent-accent" 
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                   <h4 className="text-[10px] uppercase font-black tracking-widest text-text-secondary transition-colors">Neural Core Strictness</h4>
                   <div className="grid grid-cols-3 gap-4 transition-colors">
                    {["conservative", "balanced", "aggressive"].map(s => (
                      <button 
                        key={s}
                        onClick={() => setFormData({...formData, aiStrictness: s as any})}
                        className={`p-6 rounded-2xl border transition-all text-center ${formData.aiStrictness === s ? 'bg-accent/10 border-accent shadow-lg' : 'bg-surface border-panel-border opacity-50 hover:opacity-100'}`}
                      >
                        <p className={`text-[10px] font-black uppercase tracking-widest transition-colors ${formData.aiStrictness === s ? 'text-accent' : 'text-text-secondary'}`}>{s}</p>
                      </button>
                    ))}
                   </div>
                </div>
              </motion.div>
            )}

            {activeCategory === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-10"
              >
                <div className="space-y-6">
                   <h3 className="text-xl font-bold flex items-center gap-3 text-text-primary transition-colors">
                    <ShieldCheck className="text-accent" /> Operational Security
                  </h3>
                  <div className="space-y-4 transition-colors">
                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="flex items-center gap-4 transition-colors">
                         <Clock className="text-text-secondary/40 transition-colors" size={20} />
                         <div>
                            <p className="text-sm font-bold text-text-primary transition-colors">Session Timeout</p>
                            <p className="text-xs text-text-secondary transition-colors">Seconds before mandatory re-authentication.</p>
                         </div>
                       </div>
                       <input 
                        type="number" 
                        value={formData.security.timeout}
                        onChange={(e) => setFormData({...formData, security: {...formData.security, timeout: parseInt(e.target.value)}})}
                        className="w-24 bg-surface-muted border border-panel-border p-2 rounded-lg text-sm text-right font-mono text-text-primary font-bold transition-colors"
                       />
                    </div>

                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="flex items-center gap-4 transition-colors">
                         <Monitor className="text-text-secondary/40 transition-colors" size={20} />
                         <div>
                            <p className="text-sm font-bold text-text-primary transition-colors">Login Device Tracking</p>
                            <p className="text-xs text-text-secondary transition-colors">Monitor and log session fingerprinting.</p>
                         </div>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={formData.security.deviceTracking}
                        onChange={(e) => setFormData({...formData, security: {...formData.security, deviceTracking: e.target.checked}})}
                        className="w-5 h-5 accent-accent" 
                       />
                    </div>

                    <div className="flex items-center justify-between p-6 bg-surface border border-panel-border rounded-2xl transition-colors shadow-sm">
                       <div className="flex items-center gap-4 transition-colors">
                         <Eye className="text-text-secondary/40 transition-colors" size={20} />
                         <div>
                            <p className="text-sm font-bold text-text-primary transition-colors">Audit Log Visibility</p>
                            <p className="text-xs text-text-secondary transition-colors">Allow AI to synthesize operational logs for users.</p>
                         </div>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={formData.security.auditLog}
                        onChange={(e) => setFormData({...formData, security: {...formData.security, auditLog: e.target.checked}})}
                        className="w-5 h-5 accent-accent" 
                       />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
