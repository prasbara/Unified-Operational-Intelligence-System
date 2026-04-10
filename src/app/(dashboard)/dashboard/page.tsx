"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { generateGlobalStrategy } from "@/services/aiService";
import { 
  TrendingUp, 
  Users, 
  Truck, 
  Sparkles,
  ChevronRight,
  Target,
  FileSearch,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { results, setModuleResult, addNotification } = useData();
  const [analyzing, setAnalyzing] = useState(false);
  
  const handleGlobalSync = async () => {
    if (!results.finance && !results.workforce && !results.inventory) {
      alert("Awaiting module-level data. Please analyze Finance, Workforce, or Logistics signals first to generate an Executive Summary.");
      return;
    }
    
    setAnalyzing(true);
    try {
      const report = await generateGlobalStrategy(results);
      setModuleResult("global", report);
      addNotification("ai", "Executive strategy synthesis complete.", "medium");
    } catch (e) {
      console.error(e);
      addNotification("system", "Executive framework synthesis failed.", "high");
    } finally {
      setAnalyzing(false);
    }
  };

  const metrics = [
    { name: "Financial Health", value: results.finance ? "Optimal" : "Pending", trend: "+2.4%", icon: TrendingUp, color: "text-accent" },
    { name: "Workforce Efficiency", value: results.workforce ? "84%" : "Pending", trend: "+1.2%", icon: Users, color: "text-success" },
    { name: "Logistics Stability", value: results.inventory ? "92%" : "Pending", trend: "-0.5%", icon: Truck, color: "text-warning" },
    { name: "Strategy Confidence", value: results.global ? `${Math.round(results.global.confidence * 100)}%` : "--", trend: "Stable", icon: ShieldCheck, color: "text-accent" },
  ];

  return (
    <div className="flex flex-col h-full gap-10">
      {/* Executive Header */}
      <div className="flex items-end justify-between border-b border-panel-border pb-8 transition-colors">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-text-primary mb-2 transition-colors">Executive Overview</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em] transition-colors">Strategic Operational Snapshot & AI Synthesis</p>
        </div>
        
        <button 
          onClick={handleGlobalSync} 
          disabled={analyzing}
          className="group flex items-center gap-3 px-8 py-4 bg-accent hover:opacity-90 disabled:opacity-50 text-accent-foreground rounded-2xl font-black shadow-xl shadow-accent/10 transition-all active:scale-95 transition-colors"
        >
          {analyzing ? <Activity className="animate-spin" size={20} /> : <Sparkles size={18} />}
          <span className="text-xs uppercase tracking-widest font-black">{analyzing ? "Synthesizing..." : "Sync Global Strategy"}</span>
        </button>
      </div>

      {/* Strategic Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div 
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface border border-panel-border p-6 rounded-[28px] shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
          >
            <div className={`p-3 rounded-xl bg-surface-muted w-fit mb-6 group-hover:scale-110 transition-transform`}>
               <m.icon className={m.color} size={20} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary transition-colors">{m.name}</p>
              <h3 className="text-2xl font-black text-text-primary tracking-tight transition-colors">{m.value}</h3>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${m.trend.startsWith('+') || m.trend === 'Stable' ? 'bg-success/10 text-success' : 'bg-surface-muted text-text-secondary'}`}>
                {m.trend}
              </span>
              <ArrowUpRight size={14} className="text-text-secondary/20 group-hover:text-accent transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-12 gap-10 min-h-0 pb-10">
        {/* Left: Strategic Insight Feed */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 overflow-hidden">
          <div className="bg-surface border border-panel-border rounded-[32px] shadow-sm flex flex-col h-full overflow-hidden transition-colors">
            <div className="p-8 border-b border-panel-border flex items-center justify-between transition-colors">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-text-secondary flex items-center gap-2 transition-colors">
                <Target size={16} className="text-accent" /> Strategic Insight Feed
              </h3>
              <button className="text-[10px] font-black uppercase text-accent hover:opacity-70 transition-colors">View All Signals</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-4">
              {[
                { module: "Financial", result: results.finance, label: "Equity Intelligence" },
                { module: "Workforce", result: results.workforce, label: "Human Strategy" },
                { module: "Logistics", result: results.inventory, label: "Logistics Flow" }
              ].map((m) => (
                <div key={m.module} className={`p-6 rounded-2xl border transition-all ${m.result ? 'bg-surface-muted border-panel-border' : 'border-dashed border-panel-border/50 bg-transparent opacity-40'}`}>
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-[10px] font-black uppercase tracking-widest text-accent transition-colors">{m.label}</span>
                     <span className={`w-2 h-2 rounded-full ${m.result ? 'bg-success shadow-[0_0_8px_currentColor]' : 'bg-text-secondary/30'}`} />
                  </div>
                  <h4 className="text-lg font-bold text-text-primary mb-2 transition-colors">
                    {m.result ? (m.module + " Synthesis Active") : (m.module + " Signal Offline")}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 italic transition-colors">
                    {m.result?.summary || "Awaiting operational data to initiate strategic mapping."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Decision Panel & Global Summary */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 items-stretch">
          <div className="flex-1 bg-surface border border-panel-border rounded-[32px] shadow-sm flex flex-col overflow-hidden transition-colors">
            <div className="p-8 border-b border-panel-border transition-colors">
               <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-text-secondary flex items-center gap-2 transition-colors">
                <ShieldCheck size={16} className="text-accent" /> AI Executive Synthesis
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-10 relative transition-colors">
              {!results.global && !analyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 px-6 transition-colors font-black">
                  <div className="p-6 bg-surface-muted rounded-full mb-8">
                    <FileSearch size={48} className="text-text-secondary" />
                  </div>
                  <p className="text-xl font-black italic tracking-tighter text-text-primary mb-4 uppercase">Waiting for Alignment</p>
                  <p className="text-xs text-text-secondary leading-relaxed uppercase tracking-wider font-bold">
                    Consolidate independent module insights to generate a unified executive strategy report.
                  </p>
                </div>
              )}

              {analyzing && (
                <div className="space-y-10 transition-colors">
                   <div className="h-10 bg-surface-muted rounded-2xl w-2/3 animate-pulse" />
                   <div className="space-y-4">
                     {[...Array(3)].map((_, i) => (
                       <div key={i} className="h-24 bg-surface-muted rounded-2xl animate-pulse" />
                     ))}
                   </div>
                </div>
              )}

              {results.global && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 transition-colors">
                  <section>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-accent mb-4 transition-colors">Strategic Summary</h4>
                      <p className="text-2xl font-black leading-tight tracking-tight text-text-primary italic transition-colors">
                        {results.global.summary}
                      </p>
                  </section>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-2 transition-colors">Priority Directive Hub</h4>
                    {results.global.recommendations.map((action: string, i: number) => (
                      <div key={i} className="flex gap-4 items-center bg-surface-muted border border-panel-border p-5 rounded-2xl hover:border-accent/40 transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-surface border border-panel-border flex items-center justify-center text-[10px] font-black text-accent shadow-sm shrink-0">
                          0{i+1}
                        </div>
                        <p className="text-sm font-bold text-text-primary/80 group-hover:text-text-primary transition-colors">{action}</p>
                        <ChevronRight size={14} className="ml-auto text-text-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <button className="bg-accent p-8 rounded-[32px] text-accent-foreground flex items-center justify-between shadow-xl shadow-accent/10 hover:scale-[1.02] transition-all cursor-pointer group active:scale-95 transition-colors">
             <div className="space-y-1 text-left">
               <p className="text-xs font-black uppercase tracking-widest opacity-80 transition-colors">Finalized Strategy</p>
               <h4 className="text-lg font-black tracking-tight transition-colors">Deploy Decision Set</h4>
             </div>
             <div className="p-3 bg-accent-foreground/10 rounded-xl group-hover:bg-accent-foreground/20 transition-colors">
               <ChevronRight size={24} />
             </div>
          </button>
        </div>
      </div>
    </div>
  );
}
