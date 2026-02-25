export interface ImageGenBatchItem {
  id: string;
  imageUrl: string;
  loading: boolean;
  error: boolean;
}

export interface ImageGenDimensions {
  width: number;
  height: number;
}

export interface ImageGenUserMessageType {
  id: string;
  role: 'user';
  content: string;
  input_images: string[];
}

export interface ImageGenSystemMessageType {
  id: string;
  role: 'assistant';
  content: string;
  intent: ImageGenPromptIntent;
}

export type ImageGenMessage =
  | ImageGenUserMessageType
  | ImageGenSystemMessageType;

export interface ImageGenPromptIntentPayload {
  chat_id: string;
  messages: ImageGenMessage[] | ImageGenUserMessageType;
  last_generated_images: string[];
  model: string;
  aspect_ratio: string;
}

export interface ImageGenPromptIntentClarifyResponse {
  message_id: string;
  intent: ImageGenPromptIntent.CLARIFY;
  agent_response: string;
  model_to_use: null;
  execution_groups: [[], []];
  plugin_to_use: string;
  prompt_for_enhancer: string;
  aspect_ratio: string;
}

export interface ImageGenPromptIntentGenerateResponse {
  message_id: string;
  intent: ImageGenPromptGenerateIntent;
  agent_response: string;
  model_to_use: string;
  execution_groups: [string[], string[]];
  plugin_to_use: string;
  prompt_for_enhancer: string;
  aspect_ratio: string;
}

export type ImageGenPromptIntentResponse =
  | ImageGenPromptIntentClarifyResponse
  | ImageGenPromptIntentGenerateResponse;

export enum ImageGenPromptIntent {
  CREATE = 'create',
  CLARIFY = 'clarify',
  EDIT = 'edit',
  MULTI_IMAGE_EDIT = 'multi_image_edit',
}

export type ImageGenPromptIntentType = `${ImageGenPromptIntent}`;
export type ImageGenPromptGenerateIntent = Exclude<
  ImageGenPromptIntentType,
  ImageGenPromptIntent.CLARIFY
>;

export enum ImageGenStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  FINISHED = 'finished',
  ERROR = 'error',
}

export interface ImageGenAgentRespondPayload {
  chat_id: string;
  prompt: string;
  intent: ImageGenPromptGenerateIntent;
}

export interface ImageGenAgentRespondResponse {
  agent_response: string;
  message_id: string;
}

export interface ImageGenGeneratePayload {
  prompt: string;
  style_id: string;
  chat_id: string;
  message_id: string;
  aspect_ratio: string;
  enhancer_id: string;
  count: string;
}

export interface ImageGenEditPayload extends ImageGenGeneratePayload {
  image_url: string[];
}

export interface ImageGenBackgroundRemovePayload {
  image: string;
  chatId: string;
  messageId: string;
  baseId: string;
}

export interface ImageGenUpscalePayload {
  image: string;
  chatId: string;
  messageId: string;
  baseId: string;
}

export interface ImageGenHistoryItem {
  id: string;
  title: string;
  pinned: boolean;
  thumbnails: string[];
  created_at: string;
  updated_at: string;
}

export const IMAGE_GEN_HISTORY_GROUPS = {
  PINNED: 'Pinned',
  TODAY: 'Today',
  YESTERDAY: 'Yesterday',
  PREVIOUS_WEEK: 'Previous 7 days',
  PREVIOUS_30_DAYS: 'Previous 30 days',
} as const;

export type ImageGenHistoryGroup =
  | (typeof IMAGE_GEN_HISTORY_GROUPS)[keyof typeof IMAGE_GEN_HISTORY_GROUPS]
  | string;

export type GroupedChats = Record<ImageGenHistoryGroup, ImageGenHistoryItem[]>;

export interface PinnedChats {
  chatId: string;
  title: string;
}

export interface ImageGenMessageItem {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  metadata: Metadata | null;
  attachments: string[];
  created_at: string;
  updated_at: string;
}

export interface Metadata {
  [key: string]: ImageMetadata;
}

interface ImageMetadata {
  image: string;
}

export enum AssetSourceMap {
  UNIDENTIFIED = 'unidentified',
  IMAGE_GENERATION = 'text_to_image_generation',
  IMAGE_EDITS = 'image_to_image_edits',
  BACKGROUND_REMOVE = 'background_remover',
  IMAGE_UPSCALE = 'image_upscale',
  TEXT_TO_VIDEO = 'text_to_video_generation',
  IMAGE_TO_VIDEO = 'image_to_video_generation',
}
