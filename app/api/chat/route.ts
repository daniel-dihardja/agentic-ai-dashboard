import { openai } from "@ai-sdk/openai";
import {
  Experimental_Agent as Agent,
  convertToModelMessages,
  UIMessage,
} from "ai";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const agent = new Agent({
    model: openai("gpt-4o-mini"),
    tools: {},
  });

  const stream = agent.stream({
    messages: convertToModelMessages(messages),
  });

  return stream.toUIMessageStreamResponse();
}
