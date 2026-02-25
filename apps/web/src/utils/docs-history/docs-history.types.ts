import type { SystemMessageTypeEnum } from '@/types/chat';
import type { Chat } from '@/types/chat-history';

export interface CompletionsStreamedEventDoc {
  streams: StreamDoc[];
  summary: string;
  has_error: boolean;
}

export interface StreamDoc {
  cid: string;
  id: string;
  content: string;
  type: SystemMessageTypeEnum;
  tool?: string;
  finish_reason?: string;
}

export type GetCurrentDocsChatFromHistoryReturnType =
  | { time: string; chat: Chat }
  | undefined;
