import type { SpeechToTextResponse } from './speech-to-text.types';

import { clientEnv } from '@repo/env/client';
import { baseAPIClient } from '@/libs/api-clients/base-client';

const STT_PATH = clientEnv.NEXT_PUBLIC_STT_API_PATH;

export const transcribeSpeech = async (file: Blob) => {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await baseAPIClient.post<SpeechToTextResponse>(
    `${STT_PATH}/transcribe`,
    {
      body: formData,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};
