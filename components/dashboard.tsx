import { AreaChartWidget } from "./charts/area-chart";
import { BarChartWidget } from "./charts/bar-chart";
import { LineChartWidget } from "./charts/line-chart";
import { PieChartWidget } from "./charts/pie-chart";
import { MarkdownWidget } from "./markdown-widget";

export function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      <AreaChartWidget />
      <BarChartWidget />
      <LineChartWidget />
      <PieChartWidget />
      <MarkdownWidget className="md:col-span-2" />
    </div>
  );
}
