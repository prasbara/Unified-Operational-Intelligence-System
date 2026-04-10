"use client";

import { useData } from "@/context/DataContext";
import { Sparkles, BrainCircuit, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function InsightsPage() {
  const { results } = useData();

  const insightsAggregated = [
    { module: "Finance", data: results.finance },
    { module: "Workforce", data: results.workforce },
    { module: "Logistics", data: results.inventory }
  ].filter(i => i.data !== null);

  return (
    <div className="flex flex-col h-full gap-8">
      {/* Module Header */}
      <div className="border-b border-panel-border pb-8">
        <h1 className="text-4xl font-black uppercase tracking-tight mb-2 flex items-center gap-4 text-text-primary transition-colors">
          <Sparkles className="text-accent" size={36} />
          Neural Insights Feed
        </h1>
        <p className="text-text-secondary text-sm font-medium uppercase tracking-widest transition-colors">Cross-Module Artificial Intelligence Synthesis</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {insightsAggregated.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-30 text-center gap-6 transition-colors">
             <div className="p-8 bg-surface-muted rounded-full transition-colors">
              <BrainCircuit size={48} className="text-text-secondary" />
             </div>
             <div className="max-w-xs space-y-2">
                <p className="font-black uppercase tracking-widest text-text-primary">Feed Inactive</p>
                <p className="text-[10px] leading-relaxed uppercase tracking-wider font-bold text-text-secondary">No active module signals detected. Run intelligence analysis across modules to aggregate insights.</p>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12 transition-colors">
             {insightsAggregated.map((item, idx) => (
                <motion.div 
                  key={item.module}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface border border-panel-border rounded-[32px] p-8 space-y-6 shadow-sm hover:shadow-md transition-all group"
                >
                   <div className="flex items-center justify-between">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent transition-colors">{item.module} Signal</h3>
                      <Zap size={14} className="text-accent transition-colors opacity-50 group-hover:opacity-100" />
                   </div>
                   <p className="text-lg font-bold leading-tight line-clamp-4 text-text-primary transition-colors">
                      {item.data.summary || item.data.explanation}
                   </p>
                   {item.data.risks && (
                      <div className="pt-6 border-t border-panel-border transition-colors">
                         <p className="text-[10px] font-black uppercase tracking-widest text-danger mb-2 transition-colors">Strategic Concerns</p>
                         <p className="text-xs text-text-secondary italic transition-colors font-medium">
                            {(Array.isArray(item.data.risks) ? item.data.risks[0] : item.data.risks) || "Risk analysis localized."}
                         </p>
                      </div>
                   )}
                </motion.div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
}
