// --------------------------------------------
// Shared message part union for ChatBot + Hooks
// --------------------------------------------

export type TextPart = {
  type: "text";
  text: string;
};

export type ReasoningPart = {
  type: "reasoning";
  text: string;
};

export type SourceUrlPart = {
  type: "source-url";
  url: string;
};

export type ToolPart = {
  type: `tool-${string}`;
  toolCallId: string;
  state: "output-available" | "output-error";
  input?: unknown;
  output?: unknown;
  errorText?: string;
};

export type UnknownPart = Record<string, unknown>;

export type MessagePart =
  | TextPart
  | ReasoningPart
  | SourceUrlPart
  | ToolPart
  | UnknownPart;
