import type { FC } from 'react';
import { DownloadIcon } from '@repo/icons/download';
import { Button } from '@repo/ui/button';

import { useCallback } from 'react';
import useDownloader from 'react-use-downloader';

interface DownloadResponseButtonProps {
  generatingResponse: boolean;
  correctedResponse: string;
}

export const DownloadResponseButton: FC<DownloadResponseButtonProps> = ({
  generatingResponse,
  correctedResponse,
}) => {
  const { download } = useDownloader();

  const handleDownloadResponse = useCallback(() => {
    if (!correctedResponse) return;

    const blob = new Blob([correctedResponse], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);

    download(url, 'response.txt');

    URL.revokeObjectURL(url);
  }, [correctedResponse, download]);

  return (
    <Button
      variant="icon-outline"
      size="icon-md"
      shape="pill"
      type="button"
      disabled={generatingResponse}
      onClick={handleDownloadResponse}
    >
      <DownloadIcon className="size-5" />
    </Button>
  );
};
