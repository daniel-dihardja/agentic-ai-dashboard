"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface MarkdownWidgetProps {
  className?: string;
}

export function MarkdownWidget({ className }: MarkdownWidgetProps) {
  const markdown = `
| Month     | Sales | Growth |
|-----------|-------|--------|
| January   | 186   | +5%    |
| February  | 305   | +7%    |
| March     | 237   | -3%    |
| April     | 173   | +2%    |
| May       | 209   | +4%    |

- All values are fictional
- The table uses GitHub-flavored markdown
`;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Markdown Widget</CardTitle>
        <CardDescription>
          Rendered with GitHub-flavored markdown
        </CardDescription>
      </CardHeader>

      <CardContent
        className="
          max-w-none 
          [&_table]:w-full
          [&_table]:border [&_table]:border-border
          [&_table]:mb-4
          [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:font-semibold
          [&_td]:border [&_td]:border-border [&_td]:p-2
          dark:[&_th]:border-border dark:[&_td]:border-border dark:[&_table]:border-border
        "
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </CardContent>
    </Card>
  );
}
