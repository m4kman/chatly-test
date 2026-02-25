import type { SystemMessageTypeEnum } from '@/types/chat';

export interface CompletionsStreamedEvent {
  id: string;
  cid: string;
  content: string;
  tool?: string;
  type: SystemMessageTypeEnum;
  finish_reason?: string;
}
