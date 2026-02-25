import type { ToolCalls } from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

import type { CompletionsStreamedEvent } from './streams/streams.types';
import type { ChatSourcesMap, UseChatParams } from './use-chat.types';

import type { UserPersonalityDetails } from '@/services/user/user-service.types';
import type {
  SystemMessage,
  SystemMessageContent,
  SystemMessageTypeEnum,
  UIMessage,
} from '@/types/chat';

export interface ParseResponseParams {
  reader: ReadableStreamDefaultReader<Uint8Array>;
  currentMessage: SystemMessage | undefined;
  setCurrentMessage: Dispatch<SetStateAction<SystemMessage | undefined>>;
  setCurrentContentType: Dispatch<SetStateAction<SystemMessageTypeEnum>>;
  setSourcesMap: Dispatch<SetStateAction<ChatSourcesMap>>;
  setHasToolCallAfterToken: Dispatch<SetStateAction<boolean>>;
  setCurrentToolName: Dispatch<SetStateAction<string | null>>;
  controller: AbortController;
  tools: ToolCalls;
}

export interface GenerateStreamParams extends Omit<
  UseChatParams,
  'initialMessages' | 'contextWindow' | 'ltmCount' | 'tools'
> {
  messages: UIMessage[];
  controller: AbortController;
  isWebSearch: boolean;
  summary: string;
  personality?: UserPersonalityDetails | null;
}

export type GenerateRequestBodyParams = Omit<
  GenerateStreamParams,
  'controller' | 'url' | 'getHeaders' | 'summary'
> & {
  summary?: string;
};

export interface ParseChatCompletionResponseParams {
  response: CompletionsStreamedEvent;
  content: SystemMessageContent;
  setSourcesMap: Dispatch<SetStateAction<ChatSourcesMap>>;
  tools: ToolCalls;
}
