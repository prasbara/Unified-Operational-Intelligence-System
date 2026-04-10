"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DataProvider } from "@/context/DataContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/components/auth/AuthContext";
import { Logo } from "@/components/ui/Logo";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || (!isAuthenticated && typeof window !== "undefined")) {
    return (
      <div className="h-screen w-screen bg-[#020617] flex flex-col items-center justify-center gap-8">
        <Logo variant="animated" size={80} />
        <div className="flex flex-col items-center gap-2">
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 animate-pulse">Syncing Enterprise Intelligence</p>
           <p className="text-[8px] font-bold text-slate-700 uppercase tracking-widest">UOIS v1.2.4 — Authorized Access Only</p>
        </div>
      </div>
    );
  }

  return (
    <DataProvider>
      <div className="flex h-screen overflow-hidden bg-[#020617] text-slate-50 font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          <Header />
          <main className="flex-1 overflow-y-auto bg-[#020617] relative">
            {/* Background Grid Accent */}
            <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
            
            <div className="relative z-10 p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                   {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </DataProvider>
  );
}
