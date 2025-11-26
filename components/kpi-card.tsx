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
 * Only title and value are required.
 * All other props are optional and rendered conditionally.
 */
export interface KpiCardProps {
  /** Main title of the KPI. Example: "Total Revenue" */
  title: string;

  /** The primary KPI value. Example: "€24,300" or "78%" */
  value: string | number;

  /** Short context describing the KPI. Example: "This month" */
  description?: string;

  /** Text describing the change or trend. Example: "+12.4% from last month" */
  deltaText?: string;

  /** Determines arrow direction & color. */
  deltaDirection?: "up" | "down";

  /** Additional subtext below the delta. */
  footerSubtext?: string;

  /** Optional custom Lucide icon. */
  icon?: LucideIcon;
}

export function KpiCard({
  title,
  value,
  description,
  deltaText,
  deltaDirection,
  footerSubtext,
  icon: CustomIcon,
}: KpiCardProps) {
  const Icon =
    CustomIcon ??
    (deltaDirection === "up"
      ? TrendingUp
      : deltaDirection === "down"
      ? TrendingDown
      : null);

  const trendColor =
    deltaDirection === "up"
      ? "text-green-600"
      : deltaDirection === "down"
      ? "text-red-600"
      : "";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      <CardContent>
        <div className="text-4xl font-bold tracking-tight">{value}</div>
      </CardContent>

      {(deltaText || footerSubtext) && (
        <CardFooter className="flex-col items-start gap-2 text-sm">
          {deltaText && (
            <div
              className={`flex gap-2 font-medium leading-none ${trendColor}`}
            >
              {deltaText}
              {Icon && <Icon className="h-4 w-4" />}
            </div>
          )}
          {footerSubtext && (
            <div className="text-muted-foreground leading-none">
              {footerSubtext}
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
