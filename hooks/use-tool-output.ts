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
