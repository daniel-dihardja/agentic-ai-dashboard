"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

/**
 * A single data item for the bar chart.
 * Keys must be strings. Values must be string or number.
 * Example: { month: "January", revenue: 1200 }
 */
type DataPoint = Record<string, string | number>;

/**
 * Props used to configure and populate the BarChartWidget.
 * Designed to be AI-friendly with explicit meaning and example formats.
 */
export interface BarChartWidgetProps {
  /**
   * Main title displayed at the top of the chart card.
   * Example: "Monthly Revenue"
   */
  title?: string;

  /**
   * Short descriptive text shown below the title.
   * Example: "January - June 2024"
   */
  description?: string;

  /**
   * Primary footer summary message describing performance or trend.
   * Example: "Revenue increased by 12% this quarter"
   */
  footerSummary?: string;

  /**
   * Supporting text shown below the footer summary.
   * Example: "Based on internal sales analytics"
   */
  footerSubtext?: string;

  /**
   * Array of objects representing the chart data.
   * Each object must contain:
   *   - A label field (string)
   *   - A value field (number)
   *
   * Example:
   * [
   *   { month: "January", revenue: 1200 },
   *   { month: "February", revenue: 1500 }
   * ]
   */
  data?: DataPoint[];

  /**
   * Name of the field in each data object used for the X-axis labels.
   * Must refer to a string field.
   * Example: "month"
   */
  labelKey?: string;

  /**
   * Name of the field in each data object used as the numerical value.
   * Must refer to a number field.
   * Example: "revenue"
   */
  valueKey?: string;
}

export function BarChartWidget({
  title = "Bar Chart",
  description = "January – June 2024",
  footerSummary = "Trending up by 5.2% this month",
  footerSubtext = "Visitors for the last 6 months",

  // Default dataset
  data = [
    { month: "January", desktop: 186 },
    { month: "February", desktop: 305 },
    { month: "March", desktop: 237 },
    { month: "April", desktop: 73 },
    { month: "May", desktop: 209 },
    { month: "June", desktop: 214 },
  ],

  labelKey = "month",
  valueKey = "desktop",
}: BarChartWidgetProps) {
  const chartConfig: ChartConfig = {
    [valueKey]: {
      label: valueKey,
      color: "var(--chart-1)",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 20, left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />

            <XAxis
              dataKey={labelKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) =>
                typeof value === "string" ? value.slice(0, 3) : value
              }
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />

            <Bar
              dataKey={valueKey}
              fill={chartConfig[valueKey].color}
              radius={8}
            >
              <LabelList
                dataKey={valueKey}
                position="top"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          {footerSummary}
          <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          {footerSubtext}
        </div>
      </CardFooter>
    </Card>
  );
}
