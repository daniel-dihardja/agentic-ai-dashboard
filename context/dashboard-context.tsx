"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

import type { KpiCardProps } from "@/components/kpi-card";
import type { BarChartWidgetProps } from "@/components/charts/bar-chart"; // adjust if needed

export interface StoredKpiCard {
  id: string;
  props: KpiCardProps;
}

export interface StoredChartWidget {
  id: string;
  props: BarChartWidgetProps;
}

interface DashboardContextValue {
  kpiCards: StoredKpiCard[];
  chartWidgets: StoredChartWidget[];

  addKpiCard: (props: KpiCardProps) => void;
  addChartWidget: (props: BarChartWidgetProps) => void;

  removeKpiCard: (id: string) => void;
  removeChartWidget: (id: string) => void;

  clearDashboard: () => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [kpiCards, setKpiCards] = useState<StoredKpiCard[]>([]);
  const [chartWidgets, setChartWidgets] = useState<StoredChartWidget[]>([]);

  const addKpiCard = useCallback((props: KpiCardProps) => {
    setKpiCards((prev) => [...prev, { id: crypto.randomUUID(), props }]);
  }, []);

  const addChartWidget = useCallback((props: BarChartWidgetProps) => {
    setChartWidgets((prev) => [...prev, { id: crypto.randomUUID(), props }]);
  }, []);

  const removeKpiCard = useCallback((id: string) => {
    setKpiCards((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const removeChartWidget = useCallback((id: string) => {
    setChartWidgets((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearDashboard = useCallback(() => {
    setKpiCards([]);
    setChartWidgets([]);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        kpiCards,
        chartWidgets,

        addKpiCard,
        addChartWidget,

        removeKpiCard,
        removeChartWidget,

        clearDashboard,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used inside DashboardProvider");
  }
  return ctx;
}
