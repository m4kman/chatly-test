import type { FeatureList } from '@repo/constants/features';
import type { MarkdownComponents } from '@repo/types/markdown';
import type { User } from '@repo/types/user';
import type { ReactNode } from 'react';

import type { SystemMessage as DocsMessage } from '@/types/ai-docs';
import type { SystemMessage } from '@/types/chat';

export interface CustomComponents {
  error: ({ children }: { children: ReactNode }) => ReactNode;
  correct: ({ children }: { children: ReactNode }) => ReactNode;
}

export type CustomMarkdownComponents = MarkdownComponents & CustomComponents;

export interface GetMarkdownComponentsParams {
  messageId: string;
  userId: User['id'];
  isLast: boolean;
  isDark: boolean;
}

/**
 * Props that are only relevant for the last message.
 * These are passed separately to:
 * 1. Avoid subscribing all messages to the chat context
 * 2. Prevent scroll state changes from re-rendering all messages
 *
 * CRITICAL: These props change during scroll - only pass to last message!
 */
export interface LastMessageProps {
  // Chat context values
  loading: boolean;
  fileIncluded: boolean;
  isReasoning: boolean;
  messagesReasonedTimeMap: Record<string, number>;
  hasToolCallAfterToken: boolean;
  currentToolName: string | null;
  // Scroll-related props (change during scroll!)
  stopScroll: () => void;
  escapedFromLock: boolean;
}

export interface UseSystemMessageProps {
  message: SystemMessage | DocsMessage;
  id: string;
  model: string;
  isLast: boolean;
  isChatHistory: boolean;
  feature: FeatureList;
  error: string | null;
  showChatLimitMessage: boolean;
  isFirstImageMessage: boolean;
  /** Only provided for the last message to avoid re-renders when scroll state changes */
  lastMessageProps?: LastMessageProps;
}
