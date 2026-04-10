"use client";

import { useData } from "@/context/DataContext";
import { 
  Target, 
  ChevronRight, 
  ShieldCheck, 
  Activity, 
  CheckCircle2, 
  Clock, 
  Zap,
  LayoutDashboard,
  Target as TargetIcon,
  History,
  Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function DecisionsPage() {
  const { results, logAction, executedActions, resetAll } = useData();
  const [view, setView] = useState<"pending" | "history">("pending");

  const decisionItems = [
    ...(results.global?.executive_actions || []),
    ...(results.finance?.recommendations || []),
    ...(results.workforce?.recommendations || []),
    ...(results.inventory?.recommendations?.map((r: any) => `${r.item}: ${r.action}`) || [])
  ];

  const handleExecute = (decision: string) => {
    logAction(decision);
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleString('en-US', { 
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
  };

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Module Header */}
      <div className="flex items-end justify-between border-b border-panel-border pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-text-primary mb-2 transition-colors">Decision Hub</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em] transition-colors">Prioritized execution workspace for strategic operational synthesis</p>
        </div>
        
        <div className="flex bg-surface-muted p-1 rounded-[20px] border border-panel-border shadow-sm transition-colors">
          <button 
            onClick={() => setView("pending")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${view === "pending" ? "bg-surface text-accent shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Pending {decisionItems.length > 0 && `(${decisionItems.length})`}
          </button>
          <button 
            onClick={() => setView("history")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${view === "history" ? "bg-surface text-accent shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            History {executedActions.length > 0 && `(${executedActions.length})`}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <AnimatePresence mode="wait">
          {view === "pending" ? (
            <motion.div 
              key="pending"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {decisionItems.length === 0 ? (
                <div className="h-[400px] flex flex-col items-center justify-center text-center opacity-30 gap-6 transition-colors">
                  <div className="p-8 bg-surface-muted rounded-full transition-colors">
                    <TargetIcon size={48} className="text-text-secondary" />
                  </div>
                  <div className="max-w-xs space-y-2">
                    <p className="text-xl font-black uppercase tracking-tighter text-text-primary">Workspace Empty</p>
                    <p className="text-xs text-text-secondary uppercase tracking-widest font-bold">No strategic directives detected. Run module analysis to populate decision set.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12 transition-colors">
                  {decisionItems.map((decision, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-surface border border-panel-border p-8 rounded-[40px] shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                            <Target size={120} className="text-text-primary" />
                        </div>
                        
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent font-black text-xs shadow-sm shadow-accent/5 transition-colors">
                              {idx + 1}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-accent transition-colors">Pending Execution</span>
                        </div>

                        <p className="text-xl font-black leading-tight text-text-primary mb-8 max-w-md italic transition-colors">
                            "{decision}"
                        </p>

                        <div className="flex items-center gap-4 pt-8 border-t border-panel-border transition-colors">
                            <button 
                              onClick={() => handleExecute(decision)}
                              className="flex-1 py-4 bg-accent hover:opacity-90 text-accent-foreground rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-accent/10 transition-all active:scale-95"
                            >
                              Execute Objective
                            </button>
                            <button className="px-6 py-4 bg-surface border border-panel-border text-text-secondary hover:text-text-primary rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">
                              Ignore
                            </button>
                        </div>
                      </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary flex items-center gap-2">
                    <History size={14} /> Audit Trail of Strategic Outcomes
                 </h3>
                 <button 
                    onClick={resetAll}
                    className="flex items-center gap-2 text-[10px] font-black uppercase text-danger hover:underline transition-all"
                 >
                    <Trash2 size={12} /> Purge Logs
                 </button>
              </div>

              {executedActions.length === 0 ? (
                <div className="h-[300px] flex flex-col items-center justify-center text-center opacity-20 italic">
                   No History of Strategic Action
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 pb-12">
                   {executedActions.map((item) => (
                     <div key={item.id} className="bg-surface border border-panel-border p-6 rounded-3xl flex items-center justify-between group hover:border-accent/30 transition-all">
                        <div className="flex items-center gap-6">
                           <div className="p-3 bg-success/5 rounded-2xl text-success border border-success/10">
                              <CheckCircle2 size={18} />
                           </div>
                           <div className="space-y-1">
                              <p className="text-sm font-bold text-text-primary transition-colors">{item.action}</p>
                              <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-text-secondary">
                                 <Clock size={10} /> {formatDate(item.timestamp)}
                              </div>
                           </div>
                        </div>
                        <div className="px-4 py-1.5 bg-surface-muted rounded-full border border-panel-border text-[8px] font-black uppercase tracking-[0.2em] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                           Outcome Persistent
                        </div>
                     </div>
                   ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
