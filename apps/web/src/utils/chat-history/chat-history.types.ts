import type { ToolCalls } from '@repo/types/remote-config';

import type { Dispatch, SetStateAction } from 'react';
import type { ChatSourcesMap } from '@/hooks/use-chat/use-chat.types';
import type { ChatMessageSyncResponse } from '@/services/chat/chat-service.types';
import type { UIMessage } from '@/types/chat';
import type { Chat } from '@/types/chat-history';

export interface ParseHistoryResponseParams {
  message: ChatMessageSyncResponse;
  messageIndex: number;
  sortedMessages: ChatMessageSyncResponse[];
  parsedMessages: UIMessage[];
  setSourcesMap: Dispatch<SetStateAction<ChatSourcesMap>>;
  tools: ToolCalls;
}

export type GetCurrentChatFromHistoryReturnType =
  | { time: string; chat: Chat }
  | undefined;

export interface ParseChatHistoryResponseParams {
  messages: ChatMessageSyncResponse[];
  setSourcesMap: Dispatch<SetStateAction<ChatSourcesMap>>;
  tools: ToolCalls;
}
