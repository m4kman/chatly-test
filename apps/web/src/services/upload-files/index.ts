import type { UploadServerResponse } from '@repo/libs/api-clients/upload-client';
import { clientEnv } from '@repo/env/client';
import {
  uploadClient,
  uploadClientWithoutInterceptor,
} from '@repo/libs/api-clients/upload-client';

export const uploadFiles = async (
  files: File[],
  controller: AbortController
) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append('files', file, file.name);
  });

  const { data } = await uploadClient.post<UploadServerResponse>(
    clientEnv.NEXT_PUBLIC_UPLOADS_API_PATH,
    {
      body: formData,
      signal: controller.signal,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const uploadFilesFree = async (
  files: File[],
  controller: AbortController,
  captchaToken: string
) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append('files', file, file.name);
  });

  const { data } =
    await uploadClientWithoutInterceptor.post<UploadServerResponse>(
      clientEnv.NEXT_PUBLIC_FREE_UPLOADS_API_PATH,
      {
        body: formData,
        signal: controller.signal,
        headers: {
          'X-Cft-Token': captchaToken,
        },
      },
      {
        throwOnError: true,
      }
    );

  return data;
};
