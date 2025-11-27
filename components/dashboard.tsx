"use client";

import { useDashboard } from "@/context/dashboard-context";

import { AreaChartWidget } from "./charts/area-chart";
import { BarChartWidget } from "./charts/bar-chart";
import { LineChartWidget } from "./charts/line-chart";
import { PieChartWidget } from "./charts/pie-chart";
import { KpiCard } from "./kpi-card";
import { MarkdownWidget } from "./markdown-widget";

export function Dashboard() {
  const { kpiCards } = useDashboard();

  return (
    <div className="w-full space-y-8">
      {/* ------------------- HEADLINE SECTION ------------------- */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Analytics Dashboard
        </h1>
        <p className="text-muted-foreground">
          Overview of key performance indicators and recent activity.
        </p>
      </div>

      {/* ------------------- KPI CARD GRID ------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Dynamic KPI Cards */}
        {kpiCards.map((card) => (
          <KpiCard key={card.id} {...card.props} />
        ))}
      </div>

      {/* ------------------- STATIC CHART GRID ------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <BarChartWidget />
        <AreaChartWidget />
        <LineChartWidget />
        <PieChartWidget />
        <MarkdownWidget className="md:col-span-2" />
      </div>
    </div>
  );
}
