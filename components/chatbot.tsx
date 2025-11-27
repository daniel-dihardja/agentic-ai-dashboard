"use client";

import { useState, Fragment } from "react";
import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "@ai-sdk/react";

import { useToolOutput } from "@/hooks/use-tool-output";

import { Action, Actions } from "@/components/ai-elements/actions";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Loader } from "@/components/ai-elements/loader";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ai-elements/reasoning";
import { Response } from "@/components/ai-elements/response";
import {
  Source,
  Sources,
  SourcesContent,
  SourcesTrigger,
} from "@/components/ai-elements/sources";

import { CopyIcon, RefreshCcwIcon } from "lucide-react";
import {
  MessagePart,
  ReasoningPart,
  TextPart,
  ToolPart,
} from "@/types/ai-messages";
import { DefaultChatTransport } from "ai";

interface ChatBotProps {
  api?: string;
  debug?: boolean;
  onToolOutput?: (toolName: string, result: unknown, rawPart: ToolPart) => void;
}

function SourceUrlSection({ message }: { message: UIMessage }) {
  const urlParts = message.parts.filter(
    (p) => (p as MessagePart).type === "source-url"
  ) as Extract<MessagePart, { type: "source-url" }>[];

  if (message.role !== "assistant" || urlParts.length === 0) return null;

  return (
    <Sources>
      <SourcesTrigger count={urlParts.length} />
      {urlParts.map((part, i) => (
        <SourcesContent key={`${message.id}-${i}`}>
          <Source href={part.url} title={part.url} />
        </SourcesContent>
      ))}
    </Sources>
  );
}

function TextPartBlock({
  message,
  part,
  regenerate,
  isLastAssistantMessage,
}: {
  message: UIMessage;
  part: Extract<MessagePart, { type: "text" }>;
  regenerate: () => void;
  isLastAssistantMessage: boolean;
}) {
  return (
    <>
      <Message from={message.role}>
        <MessageContent>
          <Response>{part.text}</Response>
        </MessageContent>
      </Message>

      {isLastAssistantMessage && (
        <Actions className="mt-2">
          <Action onClick={regenerate} label="Retry">
            <RefreshCcwIcon className="size-3" />
          </Action>

          <Action
            onClick={() => navigator.clipboard.writeText(part.text)}
            label="Copy"
          >
            <CopyIcon className="size-3" />
          </Action>
        </Actions>
      )}
    </>
  );
}

function ReasoningPartBlock({
  part,
  isStreaming,
}: {
  part: Extract<MessagePart, { type: "reasoning" }>;
  isStreaming: boolean;
}) {
  return (
    <Reasoning className="w-full" isStreaming={isStreaming}>
      <ReasoningTrigger />
      <ReasoningContent>{part.text}</ReasoningContent>
    </Reasoning>
  );
}

function DebugToolOutput({ part }: { part: ToolPart }) {
  return (
    <pre className="border border-muted rounded-md p-6 m-3 overflow-auto bg-blue-950 text-white">
      {JSON.stringify(part, null, 2)}
    </pre>
  );
}

function MessageRenderer({
  message,
  status,
  regenerate,
  debug,
}: {
  message: UIMessage;
  status: string;
  regenerate: () => void;
  debug: boolean;
}) {
  return (
    <div>
      <SourceUrlSection message={message} />

      {message.parts.map((rawPart, i) => {
        const part = rawPart as MessagePart;
        const key = `${message.id}-${i}`;
        const isLast = i === message.parts.length - 1;
        const isLastAssistantMessage = message.role === "assistant" && isLast;

        switch (part.type) {
          case "text":
            return (
              <Fragment key={key}>
                <TextPartBlock
                  message={message}
                  part={part as TextPart}
                  regenerate={regenerate}
                  isLastAssistantMessage={isLastAssistantMessage}
                />
              </Fragment>
            );

          case "reasoning":
            return (
              <ReasoningPartBlock
                key={key}
                part={part as ReasoningPart}
                isStreaming={
                  status === "streaming" && isLast && message.id === message.id
                }
              />
            );

          case "source-url":
            return null;

          default:
            // Tool debug display
            if (debug && (part.type as string).startsWith("tool-")) {
              return <DebugToolOutput key={key} part={part as ToolPart} />;
            }

            return null;
        }
      })}
    </div>
  );
}

export default function ChatBot({
  api = "/api/chat",
  onToolOutput,
  debug = false,
}: ChatBotProps) {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, regenerate } = useChat({
    transport: new DefaultChatTransport({ api }),
  });

  useToolOutput({ messages, onToolOutput });

  const handleSubmit = (msg: PromptInputMessage) => {
    if (!msg.text) return;
    sendMessage({ text: msg.text });
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto p-3 relative size-full h-screen">
      <div className="flex flex-col h-full">
        <Conversation className="h-full scrollbar-thin">
          <ConversationContent>
            {messages.map((msg) => (
              <MessageRenderer
                key={msg.id}
                message={msg}
                status={status}
                regenerate={regenerate}
                debug={debug}
              />
            ))}

            {status === "submitted" && <Loader />}
          </ConversationContent>

          <ConversationScrollButton />
        </Conversation>

        <PromptInput
          onSubmit={handleSubmit}
          className="mt-4"
          globalDrop
          multiple
        >
          <PromptInputBody>
            <PromptInputTextarea
              onChange={(e) => setInput(e.target.value)}
              value={input}
            />
          </PromptInputBody>

          <PromptInputFooter>
            <PromptInputTools />
            <PromptInputSubmit disabled={!input && !status} status={status} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
