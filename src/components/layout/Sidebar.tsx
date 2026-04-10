"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  TrendingUp, 
  Users, 
  Truck, 
  Settings, 
  LogOut, 
  Sparkles,
  Command,
  Target
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";
import { Logo } from "@/components/ui/Logo";

export const Sidebar = () => {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const navItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Financial Planning", path: "/finance", icon: TrendingUp },
    { name: "Workforce Strategy", path: "/workforce", icon: Users },
    { name: "Supply Logistics", path: "/inventory", icon: Truck },
    { name: "Decision Hub", path: "/decisions", icon: Target },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-surface border-r border-panel-border flex flex-col hidden md:flex transition-colors duration-300">
      {/* Branding - Adaptive */}
      <div className="p-8 pb-10">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-accent rounded-lg shadow-sm">
            <Logo variant="static" size={24} className="invert brightness-0" />
          </div>
          <div>
            <h1 className="font-black text-lg tracking-tighter uppercase text-text-primary leading-none">UOIS</h1>
            <p className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Enterprise BI</p>
          </div>
        </div>
      </div>
      
      {/* Navigation - Calm spacing */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? "bg-accent/10 text-accent shadow-sm border border-accent/20" 
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-muted"
              }`}
            >
              <Icon size={18} className={isActive ? "text-accent" : "text-text-secondary group-hover:text-text-primary transition-colors"} />
              <span className="font-bold text-[11px] uppercase tracking-wider">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      {/* Footer Profile & Intelligence Status */}
      <div className="p-4 mt-auto">
        <div className="bg-surface-muted border border-panel-border p-4 rounded-2xl mb-4 transition-colors">
          <div className="flex items-center gap-3 mb-4 leading-none">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-black text-xs shadow-md">
              {user?.name?.[0] || "U"}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-text-primary tracking-widest leading-none mb-1">{user?.name || "User"}</p>
              <p className="text-[8px] font-bold text-text-secondary uppercase tracking-widest italic">{user?.role || "Strategist"}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-all border border-transparent hover:border-danger/10"
          >
            <LogOut size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Terminate Session</span>
          </button>
        </div>

        <div className="p-3 flex items-center justify-between border-t border-panel-border pt-5">
           <div className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success"></span>
              </span>
              <span className="text-[8px] font-black text-text-secondary uppercase tracking-[0.2em]">Strategy Active</span>
           </div>
           <Command size={12} className="text-text-secondary/30" />
        </div>
      </div>
    </div>
  );
};
