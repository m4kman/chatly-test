import type { ToolCalls } from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

import type { CompletionsStreamedEvent } from '../use-chat/streams/streams.types';

import type { UseDocsAgentParams } from './use-doc-agent.types';

import type {
  Message,
  SystemMessage,
  SystemMessageContent,
  SystemMessageTypeEnum,
} from '@/types/ai-docs';

export interface ParseResponseParams {
  reader: ReadableStreamDefaultReader<Uint8Array>;
  currentMessage: SystemMessage | undefined;
  setCurrentMessage: Dispatch<SetStateAction<SystemMessage | undefined>>;
  setCurrentContentType: Dispatch<SetStateAction<SystemMessageTypeEnum>>;
  setHasToolCallAfterToken: Dispatch<SetStateAction<boolean>>;
  setCurrentToolName: Dispatch<SetStateAction<string | null>>;
  controller: AbortController;
  setContent: (string: string) => void;
  tools: ToolCalls;
}

export interface GenerateStreamParams extends Omit<
  UseDocsAgentParams,
  'initialMessages' | 'contextWindow' | 'setContent'
> {
  messages: Message[];
  controller: AbortController;
  htmlDocument: string;
  isChatMode: boolean;
  ephemeral?: boolean;
}

export type GenerateRequestBodyParams = Omit<
  GenerateStreamParams,
  'controller' | 'tools'
> & { isChatTitleGeneneration?: boolean };

export interface ParseChatCompletionResponseParams {
  response: CompletionsStreamedEvent;
  content: SystemMessageContent;
  setContent: (string: string) => void;
  tools: ToolCalls;
}
