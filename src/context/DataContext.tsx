"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

export type AppNotification = {
  id: string;
  module: "financial" | "workforce" | "inventory" | "ai" | "system";
  message: string;
  severity: "low" | "medium" | "high" | "critical";
  timestamp: number;
  isRead: boolean;
};

interface IntelligenceState {
  finance: any | null;
  workforce: any | null;
  inventory: any | null;
  global: any | null;
}

interface ExecutedAction {
  id: string;
  action: string;
  timestamp: number;
}

interface DataContextType {
  results: IntelligenceState;
  notifications: AppNotification[];
  executedActions: ExecutedAction[];
  setModuleResult: (module: keyof IntelligenceState, result: any) => void;
  addNotification: (module: AppNotification["module"], message: string, severity: AppNotification["severity"]) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
  logAction: (action: string) => void;
  resetAll: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [results, setResults] = useState<IntelligenceState>({
    finance: null,
    workforce: null,
    inventory: null,
    global: null,
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [executedActions, setExecutedActions] = useState<ExecutedAction[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Persistence (Option A: localStorage)
  useEffect(() => {
    const storedNotifications = localStorage.getItem("uois_notifications");
    const storedActions = localStorage.getItem("uois_executed_actions");
    if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
    if (storedActions) setExecutedActions(JSON.parse(storedActions));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("uois_notifications", JSON.stringify(notifications));
      localStorage.setItem("uois_executed_actions", JSON.stringify(executedActions));
    }
  }, [notifications, executedActions, hydrated]);

  const setModuleResult = useCallback((module: keyof IntelligenceState, result: any) => {
    setResults((prev) => ({ ...prev, [module]: result }));
  }, []);

  const addNotification = useCallback((
    module: AppNotification["module"], 
    message: string, 
    severity: AppNotification["severity"]
  ) => {
    const newNotif: AppNotification = {
      id: `ntf-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      module,
      message,
      severity,
      timestamp: Date.now(),
      isRead: false
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 50));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) => 
      prev.map((n) => n.id === id ? { ...n, isRead: true } : n)
    );
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const logAction = useCallback((action: string) => {
    const newAction: ExecutedAction = {
      id: `act-${Date.now()}`,
      action,
      timestamp: Date.now()
    };
    setExecutedActions((prev) => [newAction, ...prev]);
    addNotification("system", `Strategic action logged: ${action}`, "low");
  }, [addNotification]);

  const resetAll = useCallback(() => {
    setResults({
      finance: null,
      workforce: null,
      inventory: null,
      global: null,
    });
    setNotifications([]);
    setExecutedActions([]);
  }, []);

  return (
    <DataContext.Provider value={{ 
      results, 
      notifications, 
      executedActions,
      setModuleResult, 
      addNotification,
      markAsRead,
      clearNotifications,
      logAction,
      resetAll 
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
