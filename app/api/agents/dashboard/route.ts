import { openai } from "@ai-sdk/openai";
import {
  Experimental_Agent as Agent,
  convertToModelMessages,
  UIMessage,
  stepCountIs,
} from "ai";
import fs from "fs";
import path from "path";
import { generateKpiCard, generateBarChart } from "./tools";

const systemPrompt = fs.readFileSync(
  path.join(
    process.cwd(),
    "app/api/agents/dashboard/prompts/dashboard-agent.md"
  ),
  "utf8"
);

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const agent = new Agent({
    model: openai("gpt-4o-mini"),
    stopWhen: stepCountIs(5),
    temperature: 0,
    tools: {
      generateBarChart,
      generateKpiCard,
    },
    system: systemPrompt,
  });

  const stream = agent.stream({
    messages: convertToModelMessages(messages),
  });

  return stream.toUIMessageStreamResponse();
}
