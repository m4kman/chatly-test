import type { Dispatch, SetStateAction } from 'react';
import type { Message, Revision } from '@/types/ai-docs';
import type { ChatFileContent } from '@/types/chat';

export interface SessionState {
  zoomUsed: string[];
  fontUsed: string[];
  fontSize: number[];
  boldUsed: boolean;
  italicUsed: boolean;
  underlineUsed: boolean;
  strikethroughUsed: boolean;
  paragraphAlignment: string[];
  listUsed: string[];
  increaseIndent: boolean;
  decreaseIndent: boolean;
  lineHeight: number;
  margin: [number, number, number, number];
  hyperlinkUsed: boolean;
  imageUploadUsed: boolean;
  tableInsert: boolean;
  tableSize: string[];
  quickActions: string[];
  tableOptions: string[];
  tableOptionsUsed: boolean;
  aiDocsGenerationsCount: number;
  tokensConsumed: number;
  initialTokens: number;
}

export interface CreateRevisionParams {
  htmlBody?: string;
  title?: string;
  shouldOpenEditor?: boolean;
}

export type PendingAnalyticsRef = {
  promptText: string;
  files: ChatFileContent[];
  messageId: string;
  tokensBefore: number;
  generationsCountBefore: number;
  page_name: string;
  source: string;
  slug: string;
} | null;

export type TrackActionFunction = (action: keyof SessionState) => void;

export type TrackDetailFunction = (
  key: keyof SessionState,
  value: string | number | [number, number, number, number]
) => void;

export interface SessionContextFunctions {
  trackAction: TrackActionFunction;
  trackDetail: TrackDetailFunction;
  logSession: () => void;
  startDocumentSession: () => void;
}

export interface SendMessageParams {
  prompt: string;
  files: ChatFileContent[];
  sendWithSelection?: boolean;
  isChatModeOverride?: boolean;
  ephemeral?: boolean;
}

export interface DocsChatContextState extends SessionContextFunctions {
  id: string;
  messages: Message[];
  loading: boolean;
  error: string | null;
  sendMessage: (params: SendMessageParams) => Promise<void>;
  stopMessage: () => void;
  regenerateMessage: (messageId: string) => Promise<void>;
  showSelectionInPromptBox: boolean;
  setShowSelectionInPromptBox: (show: boolean) => void;
  docRevisions: Revision[];
  hasEditedDoc: boolean;
  setHasEditedDoc: (hasEditedDoc: boolean) => void;
  currentRevision: Revision | null;
  setCurrentRevision: (revision: Revision) => void;
  flushChatHistoryHandler: () => Promise<void>;
  createRevisionHandler: (params?: CreateRevisionParams) => Promise<void>;
  isChatHistory: boolean;
  hasToolCallAfterToken: boolean;
  currentToolName: string | null;
  handleDuplicateChat: (htmlBody: string) => Promise<void>;
  isChatMode: boolean;
  setIsChatMode: Dispatch<SetStateAction<boolean>>;
}
