"use client";

import { Bell, Search, UserCircle, Settings, Sun, Moon, CheckCheck, Trash2 } from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";
import { useData } from "@/context/DataContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const Header = () => {
  const { settings, updateSettings, user } = useAuth();
  const { notifications, markAsRead, clearNotifications } = useData();
  const [showPanel, setShowPanel] = useState(false);
  
  const isDark = settings.theme === "dark";
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleTheme = () => {
    updateSettings({ theme: isDark ? "light" : "dark" });
  };

  const formatDistanceToNow = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    return `${Math.floor(mins / 60)}h ago`;
  };

  return (
    <header className="h-20 border-b border-panel-border bg-background/80 backdrop-blur-md flex items-center justify-between px-12 sticky top-0 z-50 w-full transition-colors duration-300">
      {/* Search Bar - Adaptive */}
      <div className="flex items-center bg-surface px-5 py-2.5 rounded-[18px] border border-panel-border shadow-sm transition-all focus-within:ring-4 focus-within:ring-accent/5 focus-within:border-accent w-[480px] group">
        <Search size={18} className="text-text-secondary group-focus-within:text-accent transition-colors mr-3" />
        <input 
          type="text" 
          placeholder="Search business insights or strategic signals..." 
          className="bg-transparent border-none outline-none text-[13px] w-full text-text-primary placeholder:text-text-secondary/50 font-medium"
        />
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-5 pr-8 border-r border-panel-border">
           {/* Theme Toggle Button */}
           <button 
             onClick={toggleTheme}
             className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-surface border border-panel-border text-text-secondary hover:text-accent hover:border-accent transition-all group overflow-hidden"
             title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
           >
             <AnimatePresence mode="wait" initial={false}>
               {isDark ? (
                 <motion.div key="moon" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.2 }}>
                   <Moon size={18} />
                 </motion.div>
               ) : (
                 <motion.div key="sun" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.2 }}>
                   <Sun size={18} />
                 </motion.div>
               )}
             </AnimatePresence>
           </button>

           <button className="text-text-secondary hover:text-text-primary transition-colors">
              <Settings size={20} />
           </button>
           
           <div className="relative">
             <button 
               onClick={() => setShowPanel(!showPanel)}
               className="relative text-text-secondary hover:text-text-primary transition-colors group"
             >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground rounded-full border-2 border-background shadow-sm flex items-center justify-center text-[8px] font-black"
                  >
                    {unreadCount}
                  </motion.span>
                )}
             </button>

             <AnimatePresence>
               {showPanel && (
                 <>
                   <div className="fixed inset-0 z-[-1]" onClick={() => setShowPanel(false)} />
                   <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 10, x: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10, x: 20 }}
                    className="absolute top-full right-0 mt-4 w-80 bg-surface border border-panel-border shadow-enterprise-lg rounded-[32px] p-0 overflow-hidden z-[100]"
                   >
                     <div className="p-6 border-b border-panel-border bg-surface-muted/50 flex items-center justify-between">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Intelligence Feed</p>
                        <button 
                          onClick={clearNotifications}
                          className="hover:text-danger transition-colors text-text-secondary"
                        >
                          <Trash2 size={14} />
                        </button>
                     </div>
                     
                     <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-10 text-center opacity-30 italic text-xs font-bold uppercase tracking-widest text-text-secondary">
                            Zero Operational Signals
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div 
                              key={n.id} 
                              onClick={() => markAsRead(n.id)}
                              className={`p-5 border-b border-panel-border last:border-0 hover:bg-background transition-colors cursor-pointer relative group ${n.isRead ? 'opacity-60' : 'bg-accent/5'}`}
                            >
                               <div className="flex items-start justify-between mb-2">
                                  <span className={`text-[9px] font-black uppercase tracking-widest ${n.severity === 'critical' || n.severity === 'high' ? 'text-danger' : 'text-accent'}`}>
                                    {n.module} // {n.severity}
                                  </span>
                                  {!n.isRead && <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                               </div>
                               <p className="text-[11px] font-bold text-text-primary leading-snug mb-2 lowercase tracking-tight">
                                 {n.message}
                               </p>
                               <div className="flex items-center justify-between">
                                  <span className="text-[9px] font-medium text-text-secondary/50 uppercase tracking-widest">
                                    {formatDistanceToNow(n.timestamp)}
                                  </span>
                                  <CheckCheck size={12} className={`transition-colors ${n.isRead ? 'text-success' : 'text-text-secondary/20 group-hover:text-text-secondary'}`} />
                               </div>
                            </div>
                          ))
                        )}
                     </div>
                   </motion.div>
                 </>
               )}
             </AnimatePresence>
           </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[11px] font-black uppercase tracking-widest text-text-primary leading-none mb-1">{user?.name || "STRATEGIST"}</p>
            <p className="text-[9px] font-bold text-text-secondary uppercase tracking-[0.2em]">{user?.role || "SENIOR EXECUTIVE"}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface border border-panel-border flex items-center justify-center text-accent shadow-sm relative group cursor-pointer hover:border-accent transition-colors">
             <UserCircle size={28} strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </header>
  );
};
