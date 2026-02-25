import type {
  ImageGenErrorStatus,
  ImageGenFinishedStatus,
  ImageGenPendingStatus,
} from '@/schemas/image-generation';
import type {
  ImageGenMessage,
  ImageGenUserMessageType,
} from '@/types/image-generation';

export type AssetStatusResponse =
  | ImageGenPendingStatus
  | ImageGenFinishedStatus
  | ImageGenErrorStatus;

export interface GroupedAssetStatus {
  [x: string]: Array<
    ImageGenPendingStatus | ImageGenFinishedStatus | ImageGenErrorStatus
  >;
}

export interface PinImageGenChatParams {
  chatId: string;
  pinned: boolean;
}

export interface DeleteImageGenChatResponse {
  code: string;
}

export interface PinImageGenChatResponse {
  code: string;
  message: string;
}

export interface ChangeImageGenChatTitle {
  chat_id: string;
  title: string;
}

export interface GenerateChatTitleParams {
  id: string;
  messages: ImageGenMessage[] | ImageGenUserMessageType;
  last_generated_images: string[];
  model: string;
  aspect_ratio: string;
}

export interface GenerateChatTitleResponse {
  chat_id: string;
  title: string;
}

export interface AssetStatusReturnType {
  chat: GroupedAssetStatus;
  message: Array<
    ImageGenPendingStatus | ImageGenFinishedStatus | ImageGenErrorStatus
  >;
  asset: ImageGenPendingStatus | ImageGenFinishedStatus | ImageGenErrorStatus;
}

export interface GetAssetStatusParams<
  T extends keyof AssetStatusReturnType = 'chat',
> {
  id: string;
  type: T;
}
