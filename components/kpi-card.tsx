"use client";

import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

/**
 * Props used to configure and populate the KPI card.
 * Designed to be AI-friendly with explicit meaning and example formats.
 */
export interface KpiCardProps {
  /**
   * Main title of the KPI.
   * Example: "Total Revenue"
   */
  title?: string;

  /**
   * Short context describing the KPI.
   * Example: "This month"
   */
  description?: string;

  /**
   * The primary KPI value.
   * Example: "€24,300" or "78%"
   */
  value?: string | number;

  /**
   * Text describing the change or trend.
   * Example: "+12.4% from last month"
   */
  deltaText?: string;

  /**
   * Indicates whether the trend is positive or negative.
   * Determines the icon + color.
   */
  deltaDirection?: "up" | "down";

  /**
   * Extra context below the delta info.
   * Example: "Compared to previous period"
   */
  footerSubtext?: string;

  /**
   * Optional custom icon instead of the default trend icons.
   * Example: Activity, Users, DollarSign, etc.
   */
  icon?: LucideIcon;
}

export function KpiCard({
  title = "KPI Title",
  description = "KPI Description",
  value = "123",
  deltaText = "+0%",
  deltaDirection = "up",
  footerSubtext = "Additional context here",
  icon: CustomIcon,
}: KpiCardProps) {
  const Icon =
    CustomIcon ?? (deltaDirection === "up" ? TrendingUp : TrendingDown);

  const trendColor =
    deltaDirection === "up" ? "text-green-600" : "text-red-600";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="text-4xl font-bold tracking-tight">{value}</div>
      </CardContent>

      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className={`flex gap-2 font-medium leading-none ${trendColor}`}>
          {deltaText}
          <Icon className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          {footerSubtext}
        </div>
      </CardFooter>
    </Card>
  );
}
