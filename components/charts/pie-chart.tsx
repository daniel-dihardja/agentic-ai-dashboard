"use client";

import * as React from "react";
import { Label, Pie, PieChart, Sector } from "recharts";
import { PieSectorDataItem } from "recharts/types/polar/Pie";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function PieChartWidget() {
  // Mock data inside the component
  const pieData = [
    { month: "january", visitors: 186, fill: "var(--chart-1)" },
    { month: "february", visitors: 305, fill: "var(--chart-2)" },
    { month: "march", visitors: 237, fill: "var(--chart-3)" },
    { month: "april", visitors: 173, fill: "var(--chart-4)" },
    { month: "may", visitors: 209, fill: "var(--chart-5)" },
  ];

  const chartConfig = {
    january: { label: "January", color: "var(--chart-1)" },
    february: { label: "February", color: "var(--chart-2)" },
    march: { label: "March", color: "var(--chart-3)" },
    april: { label: "April", color: "var(--chart-4)" },
    may: { label: "May", color: "var(--chart-5)" },
  } satisfies ChartConfig;

  const id = "pie-widget";

  const [activeMonth, setActiveMonth] = React.useState(pieData[0].month);

  const activeIndex = pieData.findIndex((p) => p.month === activeMonth);

  const months = pieData.map((p) => p.month);

  return (
    <Card data-chart={id} className="flex flex-col">
      <ChartStyle id={id} config={chartConfig} />

      <CardHeader className="flex-row items-start pb-0">
        <div className="grid gap-1">
          <CardTitle>Pie Chart</CardTitle>
          <CardDescription>Visitors by Month</CardDescription>
        </div>

        <Select value={activeMonth} onValueChange={setActiveMonth}>
          <SelectTrigger className="ml-auto h-7 w-[130px] rounded-lg pl-2.5">
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent align="end" className="rounded-xl">
            {months.map((m) => {
              const cfg = chartConfig[m as keyof typeof chartConfig];
              return (
                <SelectItem key={m} value={m}>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className="h-3 w-3 rounded-xs"
                      style={{ backgroundColor: cfg.color }}
                    />
                    {cfg.label}
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="flex flex-1 justify-center pb-0">
        <ChartContainer
          id={id}
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />

            <Pie
              data={pieData}
              dataKey="visitors"
              nameKey="month"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({
                outerRadius = 0,
                ...props
              }: PieSectorDataItem) => (
                <g>
                  <Sector {...props} outerRadius={outerRadius + 10} />
                  <Sector
                    {...props}
                    outerRadius={outerRadius + 25}
                    innerRadius={outerRadius + 12}
                  />
                </g>
              )}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    const month = pieData[activeIndex].month;
                    const visitors =
                      pieData[activeIndex].visitors.toLocaleString();

                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {visitors}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          {chartConfig[month as keyof typeof chartConfig].label}
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
