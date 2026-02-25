import { cdnClient } from '@repo/libs/cdn-client';

export const getCdnFile = async <FileData = unknown>(
  path: string,
  headers: Record<string, string> = {}
): Promise<FileData> => {
  const response = await cdnClient.get<FileData>(
    path,
    {
      headers,
      cache: 'no-cache',
    },
    { throwOnError: true }
  );

  return response.data;
};
