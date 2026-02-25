import type { ToolCalls } from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

import type { UserPersonalityDetails } from '@/services/user/user-service.types';
import type {
  SystemMessageContent,
  SystemMessageTypeEnum,
  UIMessage,
  UserMessage,
} from '@/types/chat';

export interface UseChatParams {
  id: string;
  temperature?: number;
  contextWindow?: number;
  getHeaders: () => HeadersInit;
  url: string;
  focusMode?: string;
  ltmCount?: number;
  tools: ToolCalls;
  memoriesCount?: number;
  isMemoryEnabled?: boolean;
}

export interface AppendMessagesParams {
  newMessages: UIMessage[];
  replace?: boolean;
}

export interface SendMessageParams {
  message: UserMessage;
  model: string;
  personality?: UserPersonalityDetails | null;
}

export interface UseChatReturn {
  messages: UIMessage[];
  loading: boolean;
  currentContentType: SystemMessageTypeEnum;
  currentToolName: string | null;
  sendMessage: (params: SendMessageParams) => Promise<void>;
  stopMessage: () => void;
  error: string | null;
  regenerateMessage: ({
    messageId,
    model,
    modelTemperature,
  }: RegenerateMessageParams) => Promise<void>;
  appendMessages: (params: AppendMessagesParams) => void;
  isReasoning: boolean;
  isWebSearch: boolean;
  setIsWebSearch: Dispatch<SetStateAction<boolean>>;
  hasToolCallAfterToken: boolean;
  sourcesMap: ChatSourcesMap;
  setSourcesMap: Dispatch<SetStateAction<ChatSourcesMap>>;
  setChatSummary: Dispatch<SetStateAction<string>>;
}

export interface RegenerateMessageParams {
  messageId: string;
  model: string;
  modelTemperature?: number;
}

export interface RegenerateSystemOrUserMessageParams {
  index: number;
  model: string;
  modelTemperature?: number;
}

export interface GenerateSystemResponseParams {
  updatedMessages: UIMessage[];
  model: string;
  modelTemperature?: number;
  summary: string;
  personality?: UserPersonalityDetails | null;
}

export interface ChatSourcesMap {
  [x: string]: SystemMessageContent[SystemMessageTypeEnum.TOOL_RESULT];
}
