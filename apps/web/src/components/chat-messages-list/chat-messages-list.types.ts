import type { Model } from '@repo/types/remote-config';

import type {
  Message as DocsMessage,
  UserMessage as UserMessageDocs,
} from '@/types/ai-docs';
import type { UIMessage, UserMessage as UserMessageChat } from '@/types/chat';

export interface ChatMessagesListProps {
  messages: UIMessage[] | DocsMessage[];
  isChatHistory: boolean;
  stopScroll: () => void;
  escapedFromLock: boolean;
  regenerateMessage: (messageId: string, modelInfo: Model) => void;
  error: string | null;
  isLandingPage?: boolean;
}

export type UseChatMessagesListParams = Pick<
  ChatMessagesListProps,
  'stopScroll' | 'escapedFromLock' | 'error'
>;

export type UserMessage = UserMessageChat | UserMessageDocs;
