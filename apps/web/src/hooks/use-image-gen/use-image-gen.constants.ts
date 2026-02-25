import { ImageGenPromptIntent } from '@/types/image-generation';

export const TOAST_MESSAGES = {
  [ImageGenPromptIntent.CREATE]: 'Images Generated',
  [ImageGenPromptIntent.EDIT]: 'Image Edited',
  [ImageGenPromptIntent.MULTI_IMAGE_EDIT]: 'Images Edited',
};
