import type { Content } from '../chat';

export interface SelectionInfo {
  text: string;
  element_html: string;
}

export interface UserMessage {
  id: string;
  role: 'user';
  selection_info?: SelectionInfo;
  content: Array<Content>;
  ephemeral?: boolean;
}

export interface SystemMessage {
  id: string;
  role: 'assistant';
  content: SystemMessageContent;
}

export type Message = UserMessage | SystemMessage;

export interface Revision {
  id: string;
  message_id: string;
  html_snapshot: string;
  title: string;
  description: string;
  change_log: string;
  created_at: string;
  updated_at: string;
}

export interface NodeWithAttrs {
  attrs?: { style?: string | null };
  content?: NodeWithAttrs[];
}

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
  plan: string[];
  structure: string[];
  docsScrapper: string[];
  docsRag: string[];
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

export enum HandOffType {
  SHEETS = 'sheets',
  SLIDES = 'slides',
  IMAGE = 'image',
  OTHER = 'other',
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
