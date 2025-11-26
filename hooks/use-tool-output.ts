"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "@ai-sdk/react";
import { MessagePart, ToolPart } from "@/types/ai-messages";

interface UseToolOutputProps {
  messages: UIMessage[];

  /**
   * Called when a tool result is available for the first time.
   * - toolName: e.g. "generateBarChart"
   * - output: the parsed tool output payload
   * - rawPart: the full tool message part
   */
  onToolOutput?: (toolName: string, output: unknown, rawPart: ToolPart) => void;
}

/**
 * useToolOutput
 *
 * A React hook that detects when streamed AI messages produce a tool output.
 * It guarantees that each *distinct* tool result (based on toolCallId)
 * triggers the callback exactly once.
 *
 * Why share union types?
 * - The hook receives message.parts from the AI SDK, which may include:
 *   text parts, reasoning parts, source-url parts, tool parts, or unknown parts.
 * - The `MessagePart` and `ToolPart` union types allow safe narrowing
 *   without relying on `any` or `Record<string, unknown>`.
 *
 * How it works internally:
 * - Iterate over all messages and cast each raw part to `MessagePart`
 * - Use type guard helpers to detect tool parts
 * - Skip already-processed toolCallId values
 * - Ignore tool errors ("output-error")
 * - Trigger callback only for successful results ("output-available")
 *
 * This hook emits events (via onToolOutput) but does not return data.
 */
export function useToolOutput({ messages, onToolOutput }: UseToolOutputProps) {
  const processedTools = useRef(new Set<string>());

  useEffect(() => {
    if (!onToolOutput) return;

    for (const message of messages) {
      for (const rawPart of message.parts) {
        const part = rawPart as MessagePart;

        // Only tool parts are relevant
        if (!isToolPart(part)) continue;

        const toolPart = part as ToolPart;

        if (!toolPart.toolCallId) continue;

        const id = toolPart.toolCallId;

        // Skip duplicates
        if (processedTools.current.has(id)) continue;

        // Skip and mark errors so they are not processed repeatedly
        if (toolPart.state === "output-error") {
          processedTools.current.add(id);
          continue;
        }

        // Process valid tool outputs
        if (
          toolPart.state === "output-available" &&
          toolPart.output !== undefined
        ) {
          processedTools.current.add(id);

          const toolName = toolPart.type.replace("tool-", "");

          onToolOutput(toolName, toolPart.output, toolPart);
        }
      }
    }
  }, [messages, onToolOutput]);
}

/* -------------------------------------------------
   Type Guards (work with the shared unions)
---------------------------------------------------- */

function isToolPart(part: MessagePart): part is ToolPart {
  return (
    typeof part.type === "string" &&
    part.type.startsWith("tool-") &&
    "toolCallId" in part
  );
}
