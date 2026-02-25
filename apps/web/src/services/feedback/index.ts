import type { MessageFeedback } from '@/constants/message-feedback';
import { clientEnv } from '@repo/env/client';

import { HTTPClient } from '@repo/libs/http-client';
import { getDefaultHeaders } from '@repo/utils/auth';

export const feedbackClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_FEEDBACK_API_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});

export interface FeedbackPayload {
  feature: string;
  chatId: string;
  messageId: string;
  selectedLLM: string;
  feedbackReaction: MessageFeedback;
  feedbackMessage?: string;
}

export const submitFeedback = async (payload: FeedbackPayload) => {
  const response = await feedbackClient.post(
    '/feedback',
    {
      body: JSON.stringify(payload),
      headers: {
        'Content-Type': 'application/json',
      },
    },
    {
      throwOnError: true,
    }
  );

  return response;
};
