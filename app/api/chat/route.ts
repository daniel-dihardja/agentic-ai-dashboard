import { openai } from "@ai-sdk/openai";
import {
  Experimental_Agent as Agent,
  convertToModelMessages,
  UIMessage,
  tool,
  stepCountIs,
} from "ai";
import { z } from "zod";

export const generateKpiCard = tool({
  description:
    "Generate a KPI card by specifying all KPI properties. The tool returns the provided KpiCard configuration without modification. Use this tool when you need to create a KpiCard widget configuration.",

  inputSchema: z.object({
    title: z
      .string()
      .describe("Main title of the KPI. Example: 'Total Revenue'."),

    value: z
      .union([z.string(), z.number()])
      .describe(
        "Primary KPI value shown in large text. Example: '€24,300' or 78."
      ),

    description: z
      .string()
      .optional()
      .describe(
        "Short descriptive text providing context. Example: 'This month'."
      ),

    trendText: z
      .string()
      .optional()
      .describe(
        "Text describing the trend or change. Example: '+12.4% compared to last month'."
      ),

    trendDirection: z
      .enum(["up", "down"])
      .optional()
      .describe(
        "Direction of the trend arrow. 'up' shows a green arrow. 'down' shows a red arrow. If omitted, no arrow is shown."
      ),

    footerNote: z
      .string()
      .optional()
      .describe(
        "Additional note shown below the trend text. Example: 'Updated 5 minutes ago'."
      ),

    icon: z
      .string()
      .optional()
      .describe(
        "Optional Lucide icon name to override the default trend icon. Example: 'DollarSign'. If omitted, default icons are used."
      ),
  }),

  execute: async (params) => params,
});

export const generateBarChart = tool({
  description:
    "Generate a bar chart by specifying all chart properties. The tool returns the provided chart props without modification. Use this tool when you need to create a BarChartWidget configuration.",

  inputSchema: z.object({
    title: z
      .string()
      .describe(
        "Main title displayed at the top of the chart card. Example: 'Monthly Revenue'."
      ),

    description: z
      .string()
      .describe(
        "Short descriptive text shown below the title. Example: 'January - June 2024'."
      ),

    footerSummary: z
      .string()
      .describe(
        "Primary footer summary message describing performance or trend. Example: 'Revenue increased by 12% this quarter'."
      ),

    footerSubtext: z
      .string()
      .describe(
        "Supporting text shown below the footer summary. Example: 'Based on internal sales analytics'."
      ),

    data: z
      .array(z.record(z.string(), z.union([z.string(), z.number()])))
      .describe(
        "Array of chart data objects. Each object must contain: a label field (string) and a value field (number). Example: [{ month: 'January', revenue: 1200 }, { month: 'February', revenue: 1500 }]."
      ),

    labelKey: z
      .string()
      .describe(
        "Name of the field in each data object used for the X-axis labels. Must refer to a string field. Example: 'month'."
      ),

    valueKey: z
      .string()
      .describe(
        "Name of the field in each data object used as the numerical Y-axis value. Must refer to a number field. Example: 'revenue'."
      ),
  }),

  execute: async (params) => params,
});

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const agent = new Agent({
    model: openai("gpt-4o-mini"),
    stopWhen: stepCountIs(5),
    tools: {
      generateBarChart,
      generateKpiCard,
    },
    system: `
      When calling "generateBarChart", always provide ALL fields:
      title, description, footerSummary, footerSubtext, data, labelKey, valueKey.

      When calling "generateKpiCard", always provide at minimum:
      title and value.
      All other fields are optional, but if included, must follow the schema.

      For both tools:
      - ALWAYS generate your own mocked data.
      - NEVER ask the user for data.
      - Only call a tool when all required fields are ready.
    `,
  });

  const stream = agent.stream({
    messages: convertToModelMessages(messages),
  });

  return stream.toUIMessageStreamResponse();
}
