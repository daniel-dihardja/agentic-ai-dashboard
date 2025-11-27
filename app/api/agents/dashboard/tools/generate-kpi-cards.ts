import { tool } from "ai";
import { z } from "zod";

export const generateKpiCard = tool({
  description:
    "Generate KPI cards in a single tool call. Accepts an array of KPI card objects and returns them unchanged. Use this tool to output ALL KPI cards for the current request in ONE call. Never call this tool multiple times, and never generate more cards than the user requested or provided.",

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
      .describe("List of KPI cards to render, exactly matching user request."),
  }),

  execute: async (params) => params,
});
