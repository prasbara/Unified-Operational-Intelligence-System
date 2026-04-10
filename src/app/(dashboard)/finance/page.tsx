"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { analyzeFinance, forecastCashflow, analyzeInvoice } from "@/services/aiService";
import { 
  TrendingUp, 
  Activity, 
  ChevronRight,
  Plus, 
  RefreshCcw,
  Sparkles,
  ShieldCheck,
  DollarSign,
  Info,
  ScanLine,
  UploadCloud
} from "lucide-react";
import { motion } from "framer-motion";

export default function FinanceModule() {
  const { results, setModuleResult, addNotification } = useData();
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTask, setActiveTask] = useState<"anomaly" | "forecast" | "ocr">("anomaly");
  
  const [ocrInput, setOcrInput] = useState("");
  const [manualTransaction, setManualTransaction] = useState({
    transaction_type: "expense",
    amount: "",
    currency: "USD",
    category: "",
    description: "",
    date: new Date().toISOString().split('T')[0],
    source: "bank"
  });

  const [batchInput, setBatchInput] = useState("");
  const [context, setContext] = useState("");
  const [aiResult, setAiResult] = useState<any>(results.finance);

  const handleRunAI = async () => {
    setAnalyzing(true);
    try {
      let result;
      if (activeTask === "anomaly") {
        const payload = batchInput ? JSON.parse(batchInput) : [manualTransaction];
        result = await analyzeFinance(payload, context);
      } else if (activeTask === "forecast") {
        const payload = batchInput ? JSON.parse(batchInput) : [manualTransaction];
        result = await forecastCashflow(payload, context);
      } else {
        result = await analyzeInvoice(ocrInput);
      }
      
      setAiResult(result);
      setModuleResult("finance", result);
      addNotification("financial", "Strategic financial synthesis complete.", "medium");
    } catch (e) {
      console.error(e);
      addNotification("system", "Financial variable verification failed.", "high");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Module Header */}
      <div className="flex items-end justify-between border-b border-panel-border pb-8 transition-colors">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-text-primary mb-2 transition-colors">Financial Planning</h1>
          <p className="text-text-secondary text-sm font-medium uppercase tracking-[0.2em] transition-colors">Strategic insights via adaptive trend & pattern synthesis</p>
        </div>
        
        <div className="flex bg-surface-muted p-1 rounded-[20px] border border-panel-border shadow-sm transition-colors">
          <button 
            onClick={() => setActiveTask("anomaly")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "anomaly" ? "bg-surface text-accent shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Pattern Analysis
          </button>
          <button 
            onClick={() => setActiveTask("forecast")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "forecast" ? "bg-surface text-accent shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Trend Forecasting
          </button>
          <button 
            onClick={() => setActiveTask("ocr")}
            className={`px-6 py-2.5 rounded-[16px] text-xs font-black uppercase tracking-widest transition-all ${activeTask === "ocr" ? "bg-surface text-accent shadow-sm" : "text-text-secondary hover:text-text-primary"}`}
          >
            Invoice Synthesis
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        {/* Left: Planning Input */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="bg-surface border border-panel-border rounded-[32px] shadow-sm flex flex-col h-full overflow-hidden transition-colors">
            <div className="p-6 border-b border-panel-border bg-surface-muted/50 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2 transition-colors">
                <Plus size={14} className="text-accent" /> Strategic Variables
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              {activeTask === "ocr" ? (
                <div className="space-y-6">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50">Semantic Invoice Input</h4>
                   <div className="w-full h-40 border-2 border-dashed border-panel-border rounded-3xl flex flex-col items-center justify-center p-6 bg-surface-muted/20 group hover:border-accent transition-all">
                      <UploadCloud className="text-text-secondary mb-3 group-hover:text-accent group-hover:scale-110 transition-all font-black" size={32} />
                      <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Drag & Drop Documents</p>
                   </div>
                   <textarea 
                    value={ocrInput}
                    onChange={(e) => setOcrInput(e.target.value)}
                    placeholder="Enter invoice details for automated categorization..."
                    className="w-full h-40 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none transition-all resize-none shadow-inner"
                   />
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50">Transaction Profile</h4>
                    <div className="grid grid-cols-2 gap-4 text-text-primary">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Type</label>
                        <select 
                          value={manualTransaction.transaction_type}
                          onChange={(e) => setManualTransaction({...manualTransaction, transaction_type: e.target.value})}
                          className="w-full bg-surface-muted border border-panel-border rounded-2xl p-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none transition-all"
                        >
                          <option value="income">Internal Credit</option>
                          <option value="expense">Operational Expense</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1 font-black">Amount</label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                          <input 
                            type="number"
                            value={manualTransaction.amount}
                            onChange={(e) => setManualTransaction({...manualTransaction, amount: e.target.value})}
                            placeholder="0.00"
                            className="w-full bg-surface-muted border border-panel-border rounded-2xl p-4 pl-10 text-sm font-bold text-text-primary focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50">Insight Batch (JSON)</h4>
                    <textarea 
                        value={batchInput}
                        onChange={(e) => setBatchInput(e.target.value)}
                        placeholder='[{"amount": 12500, "category": "R&D"}]'
                        className="w-full h-32 bg-surface-muted border border-panel-border rounded-2xl p-4 text-xs font-mono text-text-secondary focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none transition-all resize-none shadow-inner"
                    />
                  </div>
                </>
              )}

              <div className="space-y-6">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/50">Business Objective</h4>
                 <input 
                    type="text"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="e.g. Scaling logistics for Q4"
                    className="w-full bg-surface-muted border border-panel-border rounded-2xl p-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none transition-all"
                 />
              </div>

              <button 
                onClick={handleRunAI}
                disabled={analyzing}
                className="w-full py-5 bg-accent hover:opacity-90 text-accent-foreground rounded-[24px] font-black shadow-xl shadow-accent/10 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95"
              >
                {analyzing ? <RefreshCcw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                <span className="text-xs uppercase tracking-widest font-black">{analyzing ? "Generating Findings..." : (activeTask === 'ocr' ? "Synthesize Document" : "Initiate Strategy Synthesis")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Synthesis Findings */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 bg-surface border border-panel-border rounded-[40px] shadow-sm flex flex-col overflow-hidden relative border-t-8 border-accent/20 transition-colors">
            <div className="p-8 border-b border-panel-border flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-3">
                <ShieldCheck size={18} className="text-success" /> Operational Synthesis Output
              </span>
              {aiResult && (
                <div className="flex items-center gap-2 px-3 py-1 bg-surface-muted border border-panel-border rounded-full transition-colors">
                  <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-text-secondary">Verified Result</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-12 relative transition-colors">
              {!aiResult && !analyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-6 transition-colors">
                  <div className="p-8 bg-surface-muted rounded-full">
                    <Activity size={48} className="text-text-secondary" />
                  </div>
                  <div className="max-w-xs space-y-2">
                    <p className="text-xl font-black uppercase tracking-tighter text-text-primary">Framework Standby</p>
                    <p className="text-xs text-text-secondary uppercase tracking-widest font-bold">Initiate analysis using strategic operational variables.</p>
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
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-6 flex items-center gap-2 transition-colors">
                      <TrendingUp size={14} /> Strategic Summary
                    </h4>
                    <p className="text-3xl font-black leading-[1.2] tracking-tight text-text-primary drop-shadow-sm transition-colors italic">
                      {aiResult.summary}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-[32px] bg-surface-muted border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-6 flex items-center gap-2 transition-colors">
                        <Sparkles size={14} /> Key Findings
                      </h4>
                      <div className="space-y-4">
                        {aiResult.insights.map((item: string, i: number) => (
                          <div key={i} className="flex gap-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            <p className="text-sm font-bold text-text-secondary leading-relaxed transition-colors">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-8 rounded-[32px] bg-surface border border-panel-border transition-colors">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-warning mb-6 flex items-center gap-2 transition-colors">
                        <Info size={14} /> Strategy Risks
                      </h4>
                      <div className="space-y-4">
                        {aiResult.risks.map((risk: string, i: number) => (
                          <div key={i} className="flex gap-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                            <p className="text-sm font-bold text-text-secondary leading-relaxed transition-colors italic">
                              {risk}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {aiResult.recommendations && aiResult.recommendations.length > 0 && (
                    <section className="bg-accent/5 p-10 rounded-[40px] border border-accent/10 shadow-sm relative overflow-hidden transition-colors">
                      <h4 className="text-xs font-black uppercase tracking-[0.4em] text-accent mb-8 transition-colors">Strategic Guidance</h4>
                      <div className="grid gap-4">
                        {aiResult.recommendations.map((rec: string, i: number) => (
                          <div key={i} className="flex gap-6 items-center bg-surface p-5 rounded-2xl border border-panel-border shadow-sm group hover:scale-[1.01] transition-transform transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 font-black text-xs shadow-md shadow-accent/10">0{i+1}</div>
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
