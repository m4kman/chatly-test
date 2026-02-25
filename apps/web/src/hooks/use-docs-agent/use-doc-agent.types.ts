import type { ToolCalls } from '@repo/types/remote-config';

import type { Message, UserMessage } from '@/types/ai-docs';
import type { SystemMessageTypeEnum } from '@/types/chat';

export interface UseDocsAgentParams {
  id: string;
  systemMessage?: string;
  initialMessages?: Message[];
  contextWindow?: number;
  setContent: (content: string) => void;
  tools: ToolCalls;
}

export interface AppendMessagesParams {
  newMessages: Message[];
  replace?: boolean;
}

export interface UseDocsAgentReturn {
  id: string;
  messages: Message[];
  loading: boolean;
  sendMessage: (
    message: UserMessage,
    htmlDocument: string,
    isChatMode: boolean,
    ephemeral: boolean
  ) => Promise<void>;
  stopMessage: () => void;
  error: string | null;
  regenerateMessage: ({
    messageId,
    htmlDocument,
  }: RegenerateMessageParams) => Promise<void>;
  appendMessages: (params: AppendMessagesParams) => void;
  currentContentType: SystemMessageTypeEnum;
  currentToolName: string | null;
  hasToolCallAfterToken: boolean;
}

export const AGENT_TOOLS = {
  WEB_RETRIEVER: 'web_retriever',
  AGENTIC_RAG_RETRIEVER: 'agentic_rag_retriever',
  SEARXNG_SEARCH: 'searxNG_search',
  GENERATE_IMAGE_BASED_ON_USER_PROMPT: 'generate_image_based_on_user_prompt',
} as const;

export type AgentTools = (typeof AGENT_TOOLS)[keyof typeof AGENT_TOOLS];

export interface CurrentToolInfo {
  currentTool: AgentTools | null;
  currentToolStatus: string | null;
}

export interface RegenerateMessageParams {
  messageId: string;
  htmlDocument: string;
  isChatMode: boolean;
}

export interface RegenerateSystemOrUserMessageParams {
  index: number;
  htmlDocument: string;
  isChatMode: boolean;
}

export interface GenerateSystemResponseParams {
  updatedMessages: Message[];
  htmlDocument: string;
  isChatMode: boolean;
  ephemeral?: boolean;
}
