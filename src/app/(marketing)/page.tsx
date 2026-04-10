"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Wallet, 
  Users, 
  Package, 
  BrainCircuit, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Globe, 
  Lock 
} from "lucide-react";

export default function LandingPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 selection:bg-blue-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="text-blue-500" size={32} />
            <span className="text-xl font-bold tracking-tighter">UOIS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-blue-400 transition-colors">Sign in</Link>
            <Link 
              href="/login" 
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-blue-500/50"
            >
              Get Access
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div {...fadeIn}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              Enterprise Grade Intelligence
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05]">
              Unified Operational <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">
                Intelligence for Enterprise
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              AI-powered financial forecasting, workforce optimization, and asset intelligence in a single, unified operational system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all group">
                Request Access <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-white/10 rounded-xl font-bold hover:bg-slate-800 transition-all">
                View Dashboard Demo
              </Link>
            </div>
          </motion.div>

          {/* Abstract Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-24 relative"
          >
            <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-[40px]" />
            <div className="relative rounded-[32px] border border-white/10 bg-slate-900/50 backdrop-blur-sm p-4 overflow-hidden shadow-2xl">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-3 space-y-4">
                  <div className="h-32 rounded-2xl bg-slate-800/50 border border-white/5 animate-pulse" />
                  <div className="h-48 rounded-2xl bg-slate-800/50 border border-white/5 animate-pulse" />
                </div>
                <div className="col-span-6">
                  <div className="h-full min-h-[400px] rounded-2xl bg-slate-800/50 border border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-8">
                            <Zap className="text-blue-500" size={24} />
                            <div className="h-4 w-32 bg-slate-700 rounded-full" />
                        </div>
                        <div className="space-y-4">
                            <div className="h-2 w-full bg-slate-700/50 rounded-full" />
                            <div className="h-2 w-[90%] bg-slate-700/50 rounded-full" />
                            <div className="h-2 w-[95%] bg-slate-700/50 rounded-full" />
                        </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-3 space-y-4">
                  <div className="h-64 rounded-2xl bg-slate-800/50 border border-white/5 animate-pulse" />
                  <div className="h-16 rounded-2xl bg-slate-800/50 border border-white/5 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-32 px-6 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Operational blindness is the silent killer of enterprise growth.</h2>
              <p className="text-slate-400 leading-relaxed text-lg mb-8">
                Traditional systems are fragmented, reactive, and siloed. They show you what happened, never what will happen.
              </p>
              <div className="space-y-4">
                 {[
                   "Financial blind spots & missed anomalies",
                   "Inefficient workforce allocation & burnout",
                   "Inventory waste & supply chain fragility",
                   "Inability to scale predictive decisions"
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3 text-slate-300">
                     <ShieldCheck className="text-red-500" size={18} />
                     <span className="font-medium">{item}</span>
                   </div>
                 ))}
              </div>
            </div>
            <div className="aspect-square bg-slate-900 rounded-3xl border border-white/5 relative p-8 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.02]" />
                <div className="relative z-10 text-center">
                    <span className="text-9xl font-black text-slate-800/50 select-none">DATA</span>
                    <p className="text-sm font-mono text-blue-500 mt-4 tracking-widest">FRAGMENTATION ANALYZED</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-32 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-bold mb-6">Core Intelligence Engines</h2>
          <p className="text-slate-400">Modular systems designed to consolidate enterprise operations.</p>
        </div>

        <motion.div 
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={fadeIn} className="p-8 rounded-3xl bg-slate-900 border border-white/5 hover:border-blue-500/50 transition-all group">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Wallet className="text-blue-500" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Financial Intelligence</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Predictive cashflow models and real-time anomaly detection. Identify risks before they impact your bottom line.
            </p>
            <div className="py-3 px-4 rounded-xl bg-slate-800/50 border border-white/5 text-sm font-semibold text-blue-400">
              AI Forecasting Engine
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={fadeIn} className="p-8 rounded-3xl bg-slate-900 border border-white/5 hover:border-indigo-500/50 transition-all group">
            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Users className="text-indigo-500" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Workforce Optimization</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Dynamic shift allocation and employee sentiment profiling. Balance operational load with human sustainability.
            </p>
            <div className="py-3 px-4 rounded-xl bg-slate-800/50 border border-white/5 text-sm font-semibold text-indigo-400">
              Sentiment & Load Analysis
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={fadeIn} className="p-8 rounded-3xl bg-slate-900 border border-white/5 hover:border-purple-500/50 transition-all group">
            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Package className="text-purple-500" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Asset & Inventory</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Predictive supply chain logistics and predictive maintenance. Maximize asset uptime and minimize inventory waste.
            </p>
            <div className="py-3 px-4 rounded-xl bg-slate-800/50 border border-white/5 text-sm font-semibold text-purple-400">
              Predictive Restock Logic
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* AI Brain Layer Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 order-2 md:order-1">
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { icon: TrendingUp, label: "Predictive Analytics" },
                        { icon: ShieldCheck, label: "Anomaly Detection" },
                        { icon: Globe, label: "Global Sync" },
                        { icon: Zap, label: "Fast Inference" }
                    ].map((item, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center gap-4">
                            <item.icon className="text-blue-500" size={24} />
                            <span className="text-sm font-bold uppercase tracking-wider text-slate-400">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h2 className="text-4xl font-bold mb-6">The AI Brain Layer of Enterprise Operations</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                UOIS doesn't just store data; it understands it. Powered by Llama 3 70B and the Groq inference engine, UOIS provides sub-second intelligence on the state of your business.
              </p>
              <Link href="/login" className="flex items-center gap-2 text-blue-500 font-bold hover:gap-4 transition-all">
                Explore the AI Core <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-32 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Research-Grade Architecture</h2>
            <p className="text-slate-400">Decoupled execution for maximum throughput.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 -z-10" />
            
            {[
                { label: "Data Ingestion", desc: "Raw signals across modules" },
                { label: "Intelligence Engine", desc: "Groq LLM Llama 3 Processing" },
                { label: "Insight Synthesis", desc: "Actionable JSON Schema" },
                { label: "Executive Dashboard", desc: "Decision Support Visualization" }
            ].map((step, i) => (
                <div key={i} className="flex-1 w-full p-6 rounded-2xl bg-slate-900 border border-white/10 text-center relative z-10">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mb-4 mx-auto shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                        {i + 1}
                    </div>
                    <h4 className="font-bold mb-2">{step.label}</h4>
                    <p className="text-xs text-slate-500">{step.desc}</p>
                </div>
            ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
                Start making intelligent <br /> decisions with UOIS
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login" className="px-10 py-5 bg-white text-slate-950 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl">
                Request Pilot Access
              </Link>
              <Link href="/login" className="px-10 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-bold backdrop-blur-md hover:bg-white/20 transition-all">
                Book Enterprise Demo
              </Link>
            </div>
            <p className="mt-8 text-white/60 text-sm flex items-center justify-center gap-2">
                <Lock size={14} /> SOC2 Type II & GDPR Compliant
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
                <BrainCircuit className="text-blue-500" size={24} />
                <span className="font-bold">UOIS</span>
            </div>
            <p className="text-slate-500 text-sm">© 2026 Unified Operational Intelligence System. All rights reserved.</p>
            <div className="flex items-center gap-6 text-slate-400">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
        </div>
      </footer>
    </div>
  );
}
