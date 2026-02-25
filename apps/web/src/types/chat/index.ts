import type { API_FEATURE_KEYS } from '@repo/constants/common';
import type { ValueOf } from '@repo/types/common';

import type { SelectionInfo } from '../ai-docs';

export interface ImageContent {
  id: string;
  name: string;
  mimetype: string;
  type: 'image_url';
  file_url: {
    url: string;
    meta_data: {
      name: string;
    };
  };
}

export interface DocumentContent {
  id: string;
  name: string;
  mimetype: string;
  type: 'file';
  file_url: {
    url: string;
    meta_data: {
      name: string;
    };
  };
}

export type ChatFileContent = ImageContent | DocumentContent;

export interface ChatTextContent {
  type: 'text';
  text: string;
}

export type Content = ChatTextContent | ChatFileContent;

export interface UserMessage {
  id: string;
  model: string;
  role: 'user';
  content: Array<Content>;
  selection_info?: SelectionInfo;
}

export interface SystemMessage {
  id: string;
  model: string;
  role: 'assistant';
  content: SystemMessageContent;
  tool?: string;
}

export type UIMessage = UserMessage | SystemMessage;

export interface CitationMessage {
  url: string;
  title: string;
  siteUrl?: string;
}

export interface SystemSearchToolResult {
  web_results: SystemWebSearchResult[];
  image_results: SystemWebSearchResult[];
  video_results: SystemWebSearchResult[];
  related_searches: string[];
  structure?: string[];
  plan?: string[];
  docsScrapper?: string[];
  docsRag?: string[];
}

export interface SystemWebSearchResult {
  title: string;
  url: string;
  content: string;
}

export enum SystemMessageTypeEnum {
  REASONING = 'reasoning',
  TOKEN = 'token',
  CITATION = 'citation',
  CITATION_IMAGE = 'citation_image',
  CITATION_VIDEO = 'citation_video',
  TOOL_CALL = 'tool_call',
  TOOL_RESULT = 'tool_result',
  DOC = 'doc',
  EMAIL_BLOCK = 'email_block',
  HAND_OFF = 'hand_off',
}

export interface SystemMessageContent {
  [SystemMessageTypeEnum.REASONING]: string;
  [SystemMessageTypeEnum.TOKEN]: string;
  [SystemMessageTypeEnum.CITATION]: CitationMessage[];
  [SystemMessageTypeEnum.CITATION_VIDEO]: CitationMessage[];
  [SystemMessageTypeEnum.TOOL_CALL]: Record<string, string[]>;
  [SystemMessageTypeEnum.TOOL_RESULT]: SystemSearchToolResult;
  [SystemMessageTypeEnum.EMAIL_BLOCK]: string;
  [SystemMessageTypeEnum.HAND_OFF]: string;
}

export interface Chat {
  chat_id: string;
  title: string;
  version?: number;
  summary: string | null;
  created_at: Date;
  updated_at: Date;
  pinned: boolean;
  thumbnail?: string;
}

export type ApiFeatureKey = ValueOf<typeof API_FEATURE_KEYS>;

export interface Memory {
  id: string;
  memory: string;
  hash: string;
  created_at: string;
  metadata: Record<'chat_id', string>;
}
