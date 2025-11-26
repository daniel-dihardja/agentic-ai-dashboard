import { AreaChartWidget } from "./charts/area-chart";
import { BarChartWidget } from "./charts/bar-chart";
import { LineChartWidget } from "./charts/line-chart";
import { PieChartWidget } from "./charts/pie-chart";
import { KpiCard } from "./kpi-card";
import { MarkdownWidget } from "./markdown-widget";

export function Dashboard() {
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
        <KpiCard
          title="Revenue"
          description="This Month"
          value="€24,300"
          deltaText="+12.4%"
          deltaDirection="up"
          footerSubtext="Compared to last month"
        />

        <KpiCard
          title="Active Users"
          description="Last 7 Days"
          value="4,920"
          deltaText="+3.2%"
          deltaDirection="up"
          footerSubtext="Weekly active users"
        />

        <KpiCard
          title="Bounce Rate"
          description="This Month"
          value="46%"
          deltaText="-1.8%"
          deltaDirection="down"
          footerSubtext="Lower is better"
        />

        <KpiCard
          title="Avg. Session Time"
          description="This Month"
          value="3m 42s"
          deltaText="+0.9%"
          deltaDirection="up"
          footerSubtext="Compared to last period"
        />
      </div>

      {/* ------------------- CHART GRID ------------------- */}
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
