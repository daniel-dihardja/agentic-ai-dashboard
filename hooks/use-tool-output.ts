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
  const processedToolsRef = useRef(new Set<string>());

  useEffect(() => {
    if (!onToolOutput) return;

    messages.forEach((message) => {
      message.parts.forEach((part) => {
        if (typeof part.type !== "string" || !part.type.startsWith("tool-")) {
          return;
        }

        if (!("toolCallId" in part)) return;

        const toolCallId = part.toolCallId;

        if (processedToolsRef.current.has(toolCallId)) return;

        if ("state" in part && part.state === "output-error") {
          processedToolsRef.current.add(toolCallId);
          return;
        }

        const isSuccess =
          "output" in part &&
          part.output !== undefined &&
          "state" in part &&
          part.state === "output-available";

        if (!isSuccess) return;

        processedToolsRef.current.add(toolCallId);

        const toolName = part.type.replace("tool-", "");
        const output = part.output;

        onToolOutput(toolName, output, part);
      });
    });
  }, [messages, onToolOutput]);
}
