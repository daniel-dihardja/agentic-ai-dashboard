import { tool } from "ai";
import { z } from "zod";

export const generateBarChart = tool({
  description:
    "Generate a bar chart by specifying all chart properties. The tool returns the provided chart props without modification.",

  inputSchema: z.object({
    title: z.string(),
    description: z.string(),
    footerSummary: z.string(),
    footerSubtext: z.string(),
    data: z.array(z.record(z.string(), z.union([z.string(), z.number()]))),
    labelKey: z.string(),
    valueKey: z.string(),
  }),

  execute: async (params) => params,
});
