import type { MessagesMeta } from '@/hooks/use-image-gen/use-image-gen.types';

import type {
  ImageGenAgentRespondPayload,
  ImageGenAgentRespondResponse,
  ImageGenPromptIntentPayload,
  ImageGenPromptIntentResponse,
} from '@/types/image-generation';
import { baseAPIClient } from '@/libs/api-clients/base-client';

import { generateAgentResponsePayload } from './agent-analyze-services.utils';

const IMAGE_GEN_ANALYZE_API_ENDPOINT = '/analyze';

export const getPromptIntent = async (
  payload: ImageGenPromptIntentPayload,
  meta?: MessagesMeta
) => {
  const body = new FormData();
  body.append('data', JSON.stringify(payload));

  if (meta) {
    body.append('metadata', JSON.stringify(meta));
  }

  const { data } = await baseAPIClient.post<ImageGenPromptIntentResponse>(
    `${IMAGE_GEN_ANALYZE_API_ENDPOINT}/intent`,
    {
      body,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getImageAgentRespond = async (
  payload: ImageGenAgentRespondPayload
) => {
  const body = generateAgentResponsePayload(payload);

  const { data } = await baseAPIClient.post<ImageGenAgentRespondResponse>(
    `${IMAGE_GEN_ANALYZE_API_ENDPOINT}/respond`,
    {
      body,
    },
    { throwOnError: true }
  );

  return data;
};
