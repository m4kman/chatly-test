import { generateId } from '@repo/utils/generate-id';
import { useCallback } from 'react';
import useDownloader from 'react-use-downloader';

import { toast } from '@/components/toast';

export const useAssetDownload = () => {
  const { download, isInProgress } = useDownloader();

  const handleAssetDownload = useCallback(
    async (url: string, fileName?: string) => {
      if (isInProgress || !url) return;

      try {
        await download(url, `${fileName ?? generateId()}.jpeg`);
      } catch {
        toast.error('Failed to download asset');
      }
    },
    [download, isInProgress]
  );

  return { handleAssetDownload };
};
