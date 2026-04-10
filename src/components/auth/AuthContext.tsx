"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface UserProfile {
  name: string;
  email: string;
  role: string;
}

interface EnterpriseSettings {
  theme: "dark" | "light";
  verbosity: "low" | "medium" | "high";
  refreshInterval: number;
  aiStrictness: "conservative" | "balanced" | "aggressive";
  modules: {
    finance: boolean;
    workforce: boolean;
    inventory: boolean;
  };
  security: {
    timeout: number;
    deviceTracking: boolean;
    auditLog: boolean;
  };
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  settings: EnterpriseSettings;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
  updateSettings: (newSettings: Partial<EnterpriseSettings>) => void;
  isLoading: boolean;
}

const defaultSettings: EnterpriseSettings = {
  theme: "dark",
  verbosity: "medium",
  refreshInterval: 30,
  aiStrictness: "balanced",
  modules: {
    finance: true,
    workforce: true,
    inventory: true
  },
  security: {
    timeout: 3600,
    deviceTracking: true,
    auditLog: true
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [settings, setSettings] = useState<EnterpriseSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("uois_session_token");
    const storedUser = localStorage.getItem("uois_user_profile");
    const storedSettings = localStorage.getItem("uois_enterprise_settings");

    if (token && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }

    if (storedSettings) {
      const parsedSettings = JSON.parse(storedSettings);
      setSettings(parsedSettings);
      
      if (parsedSettings.theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (settings.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings.theme]);

  const login = async (email: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockUser: UserProfile = {
      name: email.split("@")[0].toUpperCase(),
      email: email,
      role: "Senior Intelligence Strategist"
    };

    localStorage.setItem("uois_session_token", "enterprise_token_" + Date.now());
    localStorage.setItem("uois_user_profile", JSON.stringify(mockUser));
    
    setIsAuthenticated(true);
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("uois_session_token");
    localStorage.removeItem("uois_user_profile");
    setIsAuthenticated(false);
    setUser(null);
    router.push("/login");
  };

  const updateSettings = (newSettingsData: Partial<EnterpriseSettings>) => {
    const updated = { ...settings, ...newSettingsData };
    setSettings(updated);
    localStorage.setItem("uois_enterprise_settings", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      user, 
      settings, 
      login, 
      logout, 
      updateSettings,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
