"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { optimizeInventory, detectAssetFailure } from "@/services/aiService";
import { 
  Truck, 
  ChevronRight,
  Plus, 
  RefreshCcw,
  Sparkles,
  ShieldCheck,
  PackageCheck,
  Zap,
  Box,
  Wrench,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";

export default function InventoryModule() {
  const { results, setModuleResult, addNotification } = useData();
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTask, setActiveTask] = useState<"optimization" | "asset">("optimization");
  
  const [stockInput, setStockInput] = useState("");
  const [assetLogs, setAssetLogs] = useState("");
  const [context, setContext] = useState("");
  const [aiResult, setAiResult] = useState<any>(results.inventory);

  const handleRunAI = async () => {
    setAnalyzing(true);
    try {
      let result;
      if (activeTask === "optimization") {
        const payload = stockInput ? JSON.parse(stockInput) : [];
        result = await optimizeInventory(payload, context);
      } else {
        const payload = assetLogs ? JSON.parse(assetLogs) : {};
        result = await detectAssetFailure(payload, context);
      }
      
      setAiResult(result);
      setModuleResult("inventory", result);
      addNotification("inventory", "Logistics & asset synthesis complete.", "medium");
    } catch (e) {
      console.error(e);
      addNotification("system", "Logistics variable verification failed.", "high");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Module Header */}
      <div className="flex items-end justify-between border-b border-panel-border pb-8 transition-colors">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-text-primary mb-2 transition-colors">Supply Logistics</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em] transition-colors">Strategic procurement & predictive asset framework</p>
        </div>
        
        <div className="flex bg-surface-muted p-1 rounded-[20px] border border-panel-border shadow-sm transition-colors">
          <button 
            onClick={() => setActiveTask("optimization")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "optimization" ? "bg-surface text-warning shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Procurement Path
          </button>
          <button 
            onClick={() => setActiveTask("asset")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "asset" ? "bg-surface text-warning shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Asset Stability
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        {/* Left: Input Panel */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-surface border border-panel-border rounded-[32px] shadow-sm flex flex-col h-full overflow-hidden transition-colors">
            <div className="p-6 border-b border-panel-border bg-surface-muted/50 flex items-center justify-between transition-colors">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2 transition-colors">
                <Box size={14} className="text-warning" /> Operational Logistics
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              {activeTask === "optimization" ? (
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Current Inventory Map (JSON)</h4>
                  <textarea 
                    value={stockInput}
                    onChange={(e) => setStockInput(e.target.value)}
                    placeholder='[{"item": "SKU-402", "units": 450, "velocity": 12.5}]'
                    className="w-full h-48 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-warning/5 focus:border-warning outline-none transition-all resize-none shadow-inner transition-colors"
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Asset Condition Logs (JSON)</h4>
                  <textarea 
                    value={assetLogs}
                    onChange={(e) => setAssetLogs(e.target.value)}
                    placeholder='{"asset_id": "HVAC-01", "temp": 72, "vibration_index": 0.4}'
                    className="w-full h-48 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-warning/5 focus:border-warning outline-none transition-all resize-none shadow-inner transition-colors"
                  />
                </div>
              )}

              <div className="space-y-6">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50 transition-colors">Strategic Objective</h4>
                 <input 
                    type="text"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="e.g. Optimize for holiday demand"
                    className="w-full bg-surface-muted border border-panel-border rounded-2xl p-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-warning/5 focus:border-warning outline-none transition-all transition-colors"
                 />
              </div>

              <button 
                onClick={handleRunAI}
                disabled={analyzing}
                className="w-full py-5 bg-warning hover:opacity-90 text-black rounded-[24px] font-black shadow-xl shadow-warning/10 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95 transition-colors"
              >
                {analyzing ? <RefreshCcw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                <span className="text-xs uppercase tracking-widest font-black transition-colors">{analyzing ? "Synthesizing Logistics..." : "Initiate Logistics Logic"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Synthesis Findings */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 bg-surface border border-panel-border rounded-[40px] shadow-sm flex flex-col overflow-hidden relative border-t-8 border-warning/20 transition-colors">
            <div className="p-8 border-b border-panel-border flex items-center justify-between transition-colors">
              <span className="text-[11px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-3 transition-colors">
                <ShieldCheck size={18} className="text-success" /> Logistics Roadmap
              </span>
              {aiResult && (
                <div className="flex items-center gap-2 px-3 py-1 bg-surface-muted border border-panel-border rounded-full transition-colors">
                  <span className="w-2 h-2 rounded-full bg-warning shadow-[0_0_8px_currentColor]" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-text-secondary transition-colors">Logic Processed</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-12 relative transition-colors">
              {!aiResult && !analyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-6 transition-colors">
                   <div className="p-8 bg-surface-muted rounded-full transition-colors">
                     <PackageCheck size={48} className="text-text-secondary transition-colors" />
                   </div>
                   <div className="max-w-xs space-y-2">
                     <p className="text-xl font-black uppercase tracking-tighter text-text-primary transition-colors">Logistics Mode Active</p>
                     <p className="text-xs text-text-secondary uppercase tracking-widest font-bold transition-colors">Synthesize operational logistics via predictive framework variables.</p>
                   </div>
                </div>
              )}

              {analyzing && (
                <div className="space-y-12 transition-colors">
                   <div className="h-10 bg-surface-muted rounded-2xl w-1/3 animate-pulse transition-colors" />
                   <div className="space-y-4 transition-colors">
                     <div className="h-4 bg-surface-muted rounded-full w-full animate-pulse transition-colors" />
                     <div className="h-4 bg-surface-muted rounded-full w-4/5 animate-pulse transition-colors" />
                   </div>
                   <div className="grid grid-cols-2 gap-8 pt-8 transition-colors">
                     <div className="h-48 bg-surface-muted rounded-[32px] animate-pulse transition-colors" />
                     <div className="h-48 bg-surface-muted rounded-[32px] animate-pulse transition-colors" />
                   </div>
                </div>
              )}

              {aiResult && !analyzing && (
                <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700 transition-colors">
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-warning mb-6 flex items-center gap-2 transition-colors font-black">
                       <Zap size={14} /> Result Summary
                    </h4>
                    <p className="text-3xl font-black leading-[1.2] tracking-tight text-text-primary drop-shadow-sm transition-colors italic">
                      {aiResult.summary}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 transition-colors">
                    <div className="p-8 rounded-[32px] bg-surface-muted border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-warning mb-6 flex items-center gap-2 transition-colors font-black">
                        <PackageCheck size={14} /> Supply Insights
                      </h4>
                      <div className="space-y-4">
                        {aiResult.insights.map((item: string, i: number) => (
                           <div key={i} className="flex gap-4 transition-colors">
                             <div className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0 transition-colors" />
                             <p className="text-[11px] font-bold text-text-secondary leading-relaxed transition-colors uppercase tracking-tight">
                                {item}
                             </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-8 rounded-[32px] bg-surface border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-danger mb-6 flex items-center gap-2 transition-colors font-black">
                        <AlertTriangle size={14} /> Operational Risks
                      </h4>
                      <div className="space-y-4 transition-colors">
                        {aiResult.risks.map((item: string, i: number) => (
                           <div key={i} className="flex gap-4 transition-colors">
                             <div className="w-1.5 h-1.5 rounded-full bg-danger mt-1.5 shrink-0 transition-colors" />
                             <p className="text-[11px] font-bold text-text-secondary leading-relaxed transition-colors italic">
                                {item}
                             </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {aiResult.recommendations && aiResult.recommendations.length > 0 && (
                    <section className="bg-warning/5 p-10 rounded-[40px] border border-warning/10 shadow-sm relative overflow-hidden transition-colors">
                       <h4 className="text-xs font-black uppercase tracking-[0.4em] text-warning mb-8 transition-colors font-black">Logistics Directive Hub</h4>
                       <div className="grid gap-4 transition-colors">
                        {aiResult.recommendations.map((rec: string, i: number) => (
                          <div key={i} className="flex gap-6 items-center bg-surface p-5 rounded-2xl border border-panel-border shadow-sm group hover:scale-[1.01] transition-transform transition-colors shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-warning text-black flex items-center justify-center shrink-0 font-black text-xs shadow-md shadow-warning/10 transition-colors">0{i+1}</div>
                            <p className="text-sm font-black text-text-primary/80 leading-tight group-hover:text-text-primary transition-colors">{rec}</p>
                            <ChevronRight size={18} className="ml-auto text-text-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity transition-colors" />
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
