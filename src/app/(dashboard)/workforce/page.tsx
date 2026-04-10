"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { optimizeWorkforce, analyzeWorkforceSentiment } from "@/services/aiService";
import { 
  Users, 
  ChevronRight,
  Plus, 
  RefreshCcw,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  Users2,
  Clock,
  Heart,
  UserPlus
} from "lucide-react";
import { motion } from "framer-motion";

export default function WorkforceModule() {
  const { results, setModuleResult, addNotification } = useData();
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTask, setActiveTask] = useState<"optimization" | "sentiment">("optimization");
  
  const [employeeInput, setEmployeeInput] = useState("");
  const [demandData, setDemandData] = useState("");
  const [feedbackInput, setFeedbackInput] = useState("");
  const [context, setContext] = useState("");
  
  const [aiResult, setAiResult] = useState<any>(results.workforce);

  const handleRunAI = async () => {
    setAnalyzing(true);
    try {
      let result;
      if (activeTask === "optimization") {
        const payload = {
          employee_list: employeeInput ? JSON.parse(employeeInput) : [],
          operational_demand: demandData ? JSON.parse(demandData) : {},
        };
        result = await optimizeWorkforce(payload, context);
      } else {
        const payload = {
          feedback_text: feedbackInput,
          department: "General",
        };
        result = await analyzeWorkforceSentiment(payload, context);
      }
      
      setAiResult(result);
      setModuleResult("workforce", result);
      addNotification("workforce", "Human capital strategy synthesis complete.", "medium");
    } catch (e) {
      console.error(e);
      addNotification("system", "Workforce variable verification failed.", "high");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Module Header */}
      <div className="flex items-end justify-between border-b border-panel-border pb-8 transition-colors">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-text-primary mb-2 transition-colors">Workforce Strategy</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em] transition-colors">Adaptive human capital optimization & sentiment synthesis</p>
        </div>
        
        <div className="flex bg-surface-muted p-1 rounded-[20px] border border-panel-border shadow-sm transition-colors">
          <button 
            onClick={() => setActiveTask("optimization")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "optimization" ? "bg-surface text-success shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Roster Optimization
          </button>
          <button 
            onClick={() => setActiveTask("sentiment")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "sentiment" ? "bg-surface text-success shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Sentiment Mapping
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        {/* Left: Input Panel */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-surface border border-panel-border rounded-[32px] shadow-sm flex flex-col h-full overflow-hidden transition-colors">
             <div className="p-6 border-b border-panel-border bg-surface-muted/50 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2 transition-colors">
                <UserPlus size={14} className="text-success" /> Capital Variables
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              {activeTask === "optimization" ? (
                <>
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Staffing Profile (JSON)</h4>
                    <textarea 
                      value={employeeInput}
                      onChange={(e) => setEmployeeInput(e.target.value)}
                      placeholder='[{"name": "Staff A", "role": "Strategist"}]'
                      className="w-full h-32 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-success/5 focus:border-success outline-none transition-all resize-none shadow-inner"
                    />
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Demand Level / Events</h4>
                    <textarea 
                      value={demandData}
                      onChange={(e) => setDemandData(e.target.value)}
                      placeholder='{"peak_load": 0.85}'
                      className="w-full h-24 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-success/5 focus:border-success outline-none transition-all resize-none shadow-inner"
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Qualitative Feedback Feed</h4>
                  <textarea 
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    placeholder="Provide anonymous strings of employee sentiment..."
                    className="w-full h-64 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-success/5 focus:border-success outline-none transition-all resize-none shadow-inner"
                  />
                </div>
              )}

              <div className="space-y-6">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Strategic Context</h4>
                 <input 
                    type="text"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="e.g. Scaling human resources"
                    className="w-full bg-surface-muted border border-panel-border rounded-2xl p-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-success/5 focus:border-success outline-none transition-all"
                 />
              </div>

              <button 
                onClick={handleRunAI}
                disabled={analyzing}
                className="w-full py-5 bg-success hover:opacity-90 text-white rounded-[24px] font-black shadow-xl shadow-success/10 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95"
              >
                {analyzing ? <RefreshCcw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                <span className="text-xs uppercase tracking-widest font-black transition-colors">{analyzing ? "Mapping Human State..." : "Synthesize Human Strategy"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Synthesis Findings */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 bg-surface border border-panel-border rounded-[40px] shadow-sm flex flex-col overflow-hidden relative border-t-8 border-success/20 transition-colors">
            <div className="p-8 border-b border-panel-border flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-3 transition-colors">
                <ShieldCheck size={18} className="text-success" /> Human Strategy Synthesis
              </span>
              {aiResult && (
                <div className="flex items-center gap-2 px-3 py-1 bg-surface-muted border border-panel-border rounded-full transition-colors">
                  <span className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_currentColor]" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-text-secondary transition-colors">Verified Result</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-12 relative transition-colors">
              {!aiResult && !analyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-6 transition-colors font-black">
                   <div className="p-8 bg-surface-muted rounded-full">
                     <Users2 size={48} className="text-text-secondary" />
                   </div>
                   <div className="max-w-xs space-y-2">
                     <p className="text-xl font-black uppercase tracking-tighter text-text-primary transition-colors">Framework Standby</p>
                     <p className="text-xs text-text-secondary uppercase tracking-widest font-bold transition-colors">Initiate human capital analysis via operational variables.</p>
                   </div>
                </div>
              )}

              {analyzing && (
                <div className="space-y-12">
                   <div className="h-10 bg-surface-muted rounded-2xl w-1/3 animate-pulse" />
                   <div className="space-y-4">
                     <div className="h-4 bg-surface-muted rounded-full w-full animate-pulse" />
                     <div className="h-4 bg-surface-muted rounded-full w-4/5 animate-pulse" />
                   </div>
                   <div className="grid grid-cols-2 gap-8 pt-8">
                     <div className="h-48 bg-surface-muted rounded-[32px] animate-pulse" />
                     <div className="h-48 bg-surface-muted rounded-[32px] animate-pulse" />
                   </div>
                </div>
              )}

              {aiResult && !analyzing && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-success mb-6 flex items-center gap-2 transition-colors font-black">
                       <BrainCircuit size={14} /> Logic Overview
                    </h4>
                    <p className="text-3xl font-black leading-[1.2] tracking-tight text-text-primary drop-shadow-sm transition-colors italic">
                      {aiResult.summary}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-[32px] bg-surface-muted border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-success mb-6 flex items-center gap-2 transition-colors font-black">
                        <Clock size={14} /> Strategic Insights
                      </h4>
                      <div className="space-y-4">
                        {aiResult.insights.map((item: string, i: number) => (
                           <div key={i} className="flex gap-4">
                             <div className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                             <p className="text-[11px] font-bold text-text-secondary leading-relaxed transition-colors uppercase tracking-tight">
                                {item}
                             </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-8 rounded-[32px] bg-surface border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-warning mb-6 flex items-center gap-2 transition-colors font-black">
                        <Heart size={14} /> Strategic Risks
                      </h4>
                      <div className="space-y-4">
                        {aiResult.risks.map((item: string, i: number) => (
                           <div key={i} className="flex gap-4">
                             <div className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                             <p className="text-[11px] font-bold text-text-secondary leading-relaxed transition-colors italic">
                                {item}
                             </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {aiResult.recommendations && aiResult.recommendations.length > 0 && (
                    <section className="bg-success/5 p-10 rounded-[40px] border border-success/10 shadow-sm relative overflow-hidden transition-colors">
                       <h4 className="text-xs font-black uppercase tracking-[0.4em] text-success mb-8 transition-colors font-black">Strategy Recommendation Hub</h4>
                       <div className="grid gap-4">
                        {aiResult.recommendations.map((rec: string, i: number) => (
                          <div key={i} className="flex gap-6 items-center bg-surface p-5 rounded-2xl border border-panel-border shadow-sm group hover:scale-[1.01] transition-transform transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-success text-white flex items-center justify-center shrink-0 font-black text-xs shadow-md shadow-success/10 transition-colors">0{i+1}</div>
                            <p className="text-sm font-black text-text-primary/80 leading-tight group-hover:text-text-primary transition-colors">{rec}</p>
                            <ChevronRight size={18} className="ml-auto text-text-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
