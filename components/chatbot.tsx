"use client";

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
  type PromptInputMessage,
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
import { useChat } from "@ai-sdk/react";
import { CopyIcon, RefreshCcwIcon } from "lucide-react";
import { Fragment, useState } from "react";

interface ChatBotProps {
  debug?: boolean;
  onToolOutput?: (
    toolName: string,
    result: unknown,
    rawPart: Record<string, unknown>
  ) => void;
}

const ChatBot = ({ onToolOutput, debug = false }: ChatBotProps) => {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, regenerate } = useChat();

  useToolOutput({ messages, onToolOutput });

  const handleSubmit = (message: PromptInputMessage) => {
    const hasText = Boolean(message.text);
    if (!hasText) return;

    sendMessage({ text: message.text as string });
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto p-3 relative size-full h-screen">
      <div className="flex flex-col h-full">
        <Conversation className="h-full scrollbar-thin">
          <ConversationContent>
            {messages.map((message) => (
              <div key={message.id}>
                {/* Source URLs */}
                {message.role === "assistant" &&
                  message.parts.some((p) => p.type === "source-url") && (
                    <Sources>
                      <SourcesTrigger
                        count={
                          message.parts.filter(
                            (part) => part.type === "source-url"
                          ).length
                        }
                      />

                      {message.parts
                        .filter((p) => p.type === "source-url")
                        .map((part, i) => (
                          <SourcesContent key={`${message.id}-${i}`}>
                            <Source href={part.url} title={part.url} />
                          </SourcesContent>
                        ))}
                    </Sources>
                  )}

                {/* Message Content */}
                {message.parts.map((part, i) => {
                  const key = `${message.id}-${i}`;

                  switch (part.type) {
                    case "text":
                      return (
                        <Fragment key={key}>
                          <Message from={message.role}>
                            <MessageContent>
                              <Response>{part.text}</Response>
                            </MessageContent>
                          </Message>

                          {message.role === "assistant" &&
                            i === message.parts.length - 1 && (
                              <Actions className="mt-2">
                                <Action
                                  onClick={() => regenerate()}
                                  label="Retry"
                                >
                                  <RefreshCcwIcon className="size-3" />
                                </Action>

                                <Action
                                  onClick={() =>
                                    navigator.clipboard.writeText(part.text)
                                  }
                                  label="Copy"
                                >
                                  <CopyIcon className="size-3" />
                                </Action>
                              </Actions>
                            )}
                        </Fragment>
                      );

                    case "reasoning":
                      return (
                        <Reasoning
                          key={key}
                          className="w-full"
                          isStreaming={
                            status === "streaming" &&
                            i === message.parts.length - 1 &&
                            message.id === messages.at(-1)?.id
                          }
                        >
                          <ReasoningTrigger />
                          <ReasoningContent>{part.text}</ReasoningContent>
                        </Reasoning>
                      );

                    /* ------------------ TOOL OUTPUT (debug only) ------------------ */
                    default:
                      if (
                        debug &&
                        typeof part.type === "string" &&
                        part.type.startsWith("tool-")
                      ) {
                        return (
                          <pre
                            key={key}
                            className="border border-muted rounded-md p-6 m-3 overflow-auto bg-blue-950 text-white"
                          >
                            {JSON.stringify(part, null, 2)}
                          </pre>
                        );
                      }

                      return null;
                  }
                })}
              </div>
            ))}

            {status === "submitted" && <Loader />}
          </ConversationContent>

          <ConversationScrollButton />
        </Conversation>

        {/* Input */}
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
};

export default ChatBot;
