import type {
  ImageGenBackgroundRemovePayload,
  ImageGenUpscalePayload,
} from '@/types/image-generation';

export const generateImageRequestBody = <T extends object>(
  payload: T
): FormData => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((item) => {
          formData.append(key, item.toString());
        });
      } else if (typeof value === 'object') {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  return formData;
};

export const generateBackgroundRemoveRequestBody = (
  payload: ImageGenBackgroundRemovePayload
): FormData => {
  const body = new FormData();
  body.append('image_url', payload.image);
  body.append('chat_id', payload.chatId);
  body.append('message_id', payload.messageId);
  body.append('base_id', payload.baseId);
  body.append('style_id', '6');

  return body;
};

export const generateImageUpscaleRequestBody = (
  payload: ImageGenUpscalePayload
): FormData => {
  const body = new FormData();
  body.append('image_url', payload.image);
  body.append('chat_id', payload.chatId);
  body.append('message_id', payload.messageId);
  body.append('base_id', payload.baseId);
  body.append('style_id', '40001');

  return body;
};
