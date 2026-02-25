import type { Model } from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

import type {
  AppendMessagesParams,
  ChatSourcesMap,
} from '@/hooks/use-chat/use-chat.types';
import type { ChatMessageSyncResponse } from '@/services/chat/chat-service.types';
import type {
  ChatFileContent,
  SystemMessageTypeEnum,
  UIMessage,
} from '@/types/chat';

export interface ChatContextState {
  id: string | null;
  messages: UIMessage[];
  loading: boolean;
  isChatHistory: boolean;
  isHydrated: boolean;
  fileIncluded: boolean;
  error: string | null;
  sendMessage: (message: string, files?: ChatFileContent[]) => Promise<void>;
  stopMessage: () => void;
  regenerateMessage: (messageId: string, model: Model) => Promise<void>;
  appendMessages: (params: AppendMessagesParams) => void;
  hydrateMessages: (rawMessages: ChatMessageSyncResponse[]) => void;
  triggerIdChange: () => void;
  messagesReasonedTimeMap: Record<string, number>;
  isReasoning: boolean;
  currentContentType: SystemMessageTypeEnum;
  currentToolName: string | null;
  isWebSearch: boolean;
  setIsWebSearch: Dispatch<SetStateAction<boolean>>;
  hasToolCallAfterToken: boolean;
  sourcesMap: ChatSourcesMap;
}

export interface LogAnalyticsParams {
  files: ChatFileContent[];
  modelName: string;
  promptText: string;
  chatId: string;
  messageId: string;
  regeneration: boolean;
}
