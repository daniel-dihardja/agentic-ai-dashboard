import { tool } from "ai";
import { z } from "zod";

export const generateKpiCard = tool({
  description:
    "Generate one or more KPI cards. Returns an array of KPI configurations without modification.",

  inputSchema: z.object({
    cards: z
      .array(
        z.object({
          title: z.string().describe("Main title of the KPI."),
          value: z.union([z.string(), z.number()]).describe("Main KPI value."),
          description: z.string().optional(),
          trendText: z.string().optional(),
          trendDirection: z.enum(["up", "down"]).optional(),
          footerNote: z.string().optional(),
        })
      )
      .describe("Array of KPI card objects."),
  }),

  execute: async (params) => params,
});
