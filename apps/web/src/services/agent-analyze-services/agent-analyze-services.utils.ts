import type { ImageGenAgentRespondPayload } from '@/types/image-generation';

export const generateAgentResponsePayload = (
  payload: ImageGenAgentRespondPayload
) => {
  const formData = new FormData();
  formData.append('chat_id', payload.chat_id);
  formData.append('prompt', payload.prompt);
  formData.append('intent', payload.intent);

  return formData;
};
