"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "@ai-sdk/react";

interface UseToolOutputProps {
  messages: UIMessage[];
  onToolOutput?: (
    toolName: string,
    output: unknown,
    rawPart: Record<string, unknown>
  ) => void;
}

/**
 * useToolOutput
 *
 * A React hook that listens to AI SDK chat messages and detects when a tool
 * has successfully produced output. When a tool result appears for the first
 * time, the hook invokes the provided `onToolOutput` callback.
 *
 * Why this hook exists:
 * - The AI SDK streams messages that may contain tool calls and tool results.
 * - A single message may contain multiple parts of different types
 *   (text, reasoning, tool-call, tool-result, source-url, etc.).
 * - When a tool result arrives, it should be passed exactly once to the UI
 *   (for example to render a chart, update a dashboard, or trigger a workflow).
 *
 * What it does:
 * - Scans each message and identifies tool-related parts (`type === "tool-*"`).
 * - Ensures the part contains a toolCallId (required for deduplication).
 * - Skips error states (e.g., "output-error").
 * - Detects successful tool outputs ("output-available").
 * - Guarantees the callback is fired **only once per tool call**,
 *   even if React re-renders or messages update multiple times.
 *
 * How to use it:
 * ```tsx
 * const { messages } = useChat();
 *
 * useToolOutput({
 *   messages,
 *   onToolOutput: (toolName, output) => {
 *     // Example: render a chart widget
 *     addChartToDashboard(output);
 *   }
 * });
 * ```
 *
 * This hook does not return anything — it acts like an event listener that
 * emits events when new tool outputs arrive.
 */
export function useToolOutput({ messages, onToolOutput }: UseToolOutputProps) {
  const processedTools = useRef(new Set<string>());

  useEffect(() => {
    if (!onToolOutput) return;

    for (const message of messages) {
      for (const part of message.parts as unknown[]) {
        if (!isObject(part)) continue;
        if (!isToolPart(part)) continue;
        if (!hasToolCallId(part)) continue;

        const id = part.toolCallId;

        if (processedTools.current.has(id)) continue;

        if (isErrorOutput(part)) {
          processedTools.current.add(id);
          continue;
        }

        if (!isSuccessOutput(part)) continue;

        processedTools.current.add(id);

        const toolName = part.type.replace("tool-", "");
        onToolOutput(toolName, part.output, part);
      }
    }
  }, [messages, onToolOutput]);
}

/* -------------------------------------------------
   Narrowing Helpers
---------------------------------------------------- */

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isToolPart(
  part: Record<string, unknown>
): part is Record<string, unknown> & { type: string } {
  return (
    "type" in part &&
    typeof part.type === "string" &&
    part.type.startsWith("tool-")
  );
}

function hasToolCallId(
  part: Record<string, unknown>
): part is Record<string, unknown> & { toolCallId: string } {
  return "toolCallId" in part && typeof part.toolCallId === "string";
}

function isErrorOutput(
  part: Record<string, unknown>
): part is Record<string, unknown> & { state: "output-error" } {
  return "state" in part && part.state === "output-error";
}

function isSuccessOutput(part: Record<string, unknown>): part is Record<
  string,
  unknown
> & {
  state: "output-available";
  output: unknown;
} {
  return (
    "state" in part && part.state === "output-available" && "output" in part
  );
}
