import type {
  ImageGenBackgroundRemovePayload,
  ImageGenEditPayload,
  ImageGenGeneratePayload,
  ImageGenUpscalePayload,
} from '@/types/image-generation';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';

import { baseAPIClient } from '@/libs/api-clients/base-client';

import {
  generateBackgroundRemoveRequestBody,
  generateImageRequestBody,
  generateImageUpscaleRequestBody,
} from './image-gen-services.utils';

const IMAGE_GEN_IMAGE_API_ENDPOINT = '/image';
const ENHANCED_PROMPT_HEADER = 'x-enhanced-prompt';

baseAPIClient.interceptors.response.use(
  <T>({ data, response }: { data: T; response: Response }) => {
    const requestUrl = response.url;
    const isImageGenerationResponse = requestUrl.includes(
      `${IMAGE_GEN_IMAGE_API_ENDPOINT}/generate`
    );

    if (isImageGenerationResponse) {
      const enhancedPrompt = response.headers.get(ENHANCED_PROMPT_HEADER);
      if (enhancedPrompt && typeof window !== 'undefined') {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.PROMPT_ENHANCED_STATUS,
          'true'
        );
      }
    }

    return { data, response };
  }
);

export const generateImage = async (
  payload: ImageGenGeneratePayload,
  signal?: AbortSignal
) => {
  const body = generateImageRequestBody(payload);

  const { data } = await baseAPIClient.post<Record<'id', string>[]>(
    `${IMAGE_GEN_IMAGE_API_ENDPOINT}/generate`,
    {
      body,
      signal,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const generateEditImage = async (
  payload: ImageGenEditPayload,
  signal?: AbortSignal
) => {
  const body = generateImageRequestBody(payload);

  const { data } = await baseAPIClient.post<Record<'id', string>[]>(
    `${IMAGE_GEN_IMAGE_API_ENDPOINT}/generate/edits`,
    {
      body,
      signal,
    },
    { throwOnError: true }
  );

  return data;
};

export const generateBackgroundRemoval = async (
  payload: ImageGenBackgroundRemovePayload
) => {
  const body = generateBackgroundRemoveRequestBody(payload);

  const { data } = await baseAPIClient.post<Record<'id', string>[]>(
    `${IMAGE_GEN_IMAGE_API_ENDPOINT}/background/remove`,
    {
      body,
    },
    { throwOnError: true }
  );

  return data;
};

export const generateUpscaleImage = async (payload: ImageGenUpscalePayload) => {
  const body = generateImageUpscaleRequestBody(payload);

  const { data } = await baseAPIClient.post<Record<'id', string>[]>(
    `${IMAGE_GEN_IMAGE_API_ENDPOINT}/enhance/upscale`,
    { body },
    { throwOnError: true }
  );

  return data;
};
