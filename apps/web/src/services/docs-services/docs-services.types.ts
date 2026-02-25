import type { Revision, SelectionInfo } from '@/types/ai-docs';

export interface GetRevisionsResponse {
  revisions: Revision[];
}

export interface UpdateRevisionResponse {
  status: string;
}

export interface GetMessagesResponse {
  messages: HistoryMessage[];
}

export interface HistoryMessage {
  id: string;
  content: string;
  model: null;
  role: string;
  attachments: null;
  metadata: null;
  created_at: string;
  updated_at: string;
  parent_id?: string;
  selection_info?: SelectionInfo;
}

export interface ChatTitleSyncResponse {
  chat_id: string;
  title: string;
}

export interface FlushChatHistoryResponse extends UpdateRevisionResponse {}
