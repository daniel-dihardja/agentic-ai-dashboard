import { openai } from "@ai-sdk/openai";
import {
  Experimental_Agent as Agent,
  convertToModelMessages,
  UIMessage,
  tool,
  stepCountIs,
} from "ai";
import { z } from "zod";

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
    tools: { generateBarChart },
    system: `
    When calling "generateBarChart", always provide ALL fields:
    title, description, footerSummary, footerSubtext, data, labelKey, valueKey.
    For now, ALWAYS generate your own mocked data. Never ask the user for data.
    Only call the tool when all fields are ready—never partially.
  `,
  });

  const stream = agent.stream({
    messages: convertToModelMessages(messages),
  });

  return stream.toUIMessageStreamResponse();
}
