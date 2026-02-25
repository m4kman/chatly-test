import type { UIMessage } from '@/types/chat';
import type { Chat, Counts } from '@/types/chat-history';

export interface GetAllChatsResponse {
  chats: Chat[];
  counts: Counts;
}

export interface ChatSyncResponse {
  chat_id: string;
  title: string;
  version?: number;
  pinned: boolean;
  summary: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface ChatTitleSyncResponse {
  chat_id: string;
  title: string;
}

export interface ChatMessageSyncResponse {
  id: string; // message ID
  content: string;
  role: string;
  model: string;
  created_at: string;
  parent_id: string;
  updated_at: string;
}

export interface ChatDeleteResponse {
  code: string;
}

export interface ChatBulkDeleteResponse {
  status: string;
}

interface ChatMessageSyncFileContent {
  type: 'image_url' | 'file';
  mimetype: string;
  file_url: {
    url: string;
    meta_data?: {
      name: string;
    };
  };
}

interface ChatMessageSyncTextContent {
  type: 'text';
  text: string;
}

export type ChatMessageSyncContent =
  | ChatMessageSyncFileContent
  | ChatMessageSyncTextContent;

export interface GetChatSummaryParams {
  chatId: string;
  ltmSummary?: string;
  messages: UIMessage[];
}

export interface SaveChatMemoryParams {
  chatId: string;
  messages: UIMessage[];
}
