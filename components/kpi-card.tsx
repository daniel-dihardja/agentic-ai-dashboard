"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export interface KpiCardProps {
  title: string;
  value: string | number;
  description?: string;
  trendText?: string;
  trendDirection?: "up" | "down";
  footerNote?: string;
}

export function KpiCard({
  title,
  value,
  description,
  trendText,
  trendDirection,
  footerNote,
}: KpiCardProps) {
  /** Trend color for text */
  const trendColor =
    trendDirection === "up"
      ? "text-green-600"
      : trendDirection === "down"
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

      {(trendText || footerNote) && (
        <CardFooter className="flex-col items-start gap-2 text-sm">
          {trendText && (
            <div
              className={`flex gap-2 font-medium leading-none ${trendColor}`}
            >
              {trendText}
            </div>
          )}

          {footerNote && (
            <div className="text-muted-foreground leading-none">
              {footerNote}
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
