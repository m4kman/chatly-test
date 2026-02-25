import type {
  ImageGenAspectRatioItem,
  ImageGenModelItem,
} from '@repo/types/remote-config';
import type { Dispatch, RefObject, SetStateAction } from 'react';

import type { MessagesMeta } from '@/hooks/use-image-gen/use-image-gen.types';
import type { ImageGenFinishedStatus } from '@/schemas/image-generation';
import type { ChatFileContent } from '@/types/chat';
import type {
  ImageGenMessage,
  ImageGenPromptIntentResponse,
} from '@/types/image-generation';

export interface SendImageBatchMessageParams {
  prompt: string;
  files?: ChatFileContent[];
  model?: ImageGenModelItem;
  aspectRatio?: ImageGenAspectRatioItem;
}

export interface ImageGenContextState {
  formRef: RefObject<HTMLDivElement | null>;
  isChatHistory: boolean;
  chatId: string;
  messages: ImageGenMessage[];
  setMessages: Dispatch<SetStateAction<ImageGenMessage[]>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  currentIntent?: ImageGenPromptIntentResponse;
  sendImageBatchMessage: (params: SendImageBatchMessageParams) => Promise<void>;
  regenerateMessage: (messageId: string) => Promise<void>;
  currentImageGenMessageId: string;
  messagesMeta: MessagesMeta;
  setMessagesMeta: Dispatch<SetStateAction<MessagesMeta>>;
  removeBackground: (asset: ImageGenFinishedStatus) => Promise<void>;
  upscaleAsset: (asset: ImageGenFinishedStatus) => Promise<void>;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  registerScrollContainer: (ref: HTMLDivElement | null) => void;
}
