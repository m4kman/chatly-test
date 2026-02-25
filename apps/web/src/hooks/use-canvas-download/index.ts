import { useCallback, useState } from 'react';

import { toast } from '@/components/toast';

interface UseCanvasDownloadReturn {
  downloadCanvas: (
    canvas: HTMLCanvasElement | null,
    fileName: string
  ) => Promise<void>;
  isDownloading: boolean;
  error: Error | null;
}

export const useCanvasDownload = (): UseCanvasDownloadReturn => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const downloadCanvas = useCallback(
    (canvas: HTMLCanvasElement | null, fileName: string): Promise<void> => {
      if (!canvas) {
        const err = new Error('Canvas element is not available');
        setError(err);
        toast.error('Failed to download image');
        throw err;
      }

      if (isDownloading) {
        return Promise.resolve();
      }

      setIsDownloading(true);
      setError(null);

      return new Promise<void>((resolve, reject) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              const err = new Error('Failed to create blob from canvas');
              setError(err);
              setIsDownloading(false);
              toast.error('Failed to download image');
              reject(err);
              return;
            }

            try {
              const url = URL.createObjectURL(blob);

              const link = document.createElement('a');
              link.href = url;
              link.download = `${fileName}.png`;

              document.body.appendChild(link);
              link.click();

              document.body.removeChild(link);
              URL.revokeObjectURL(url);

              setIsDownloading(false);
              toast.success('Image downloaded successfully');
              resolve();
            } catch (err) {
              const downloadError =
                err instanceof Error ? err : new Error('Download failed');
              setError(downloadError);
              setIsDownloading(false);
              toast.error('Failed to download image');
              reject(downloadError);
            }
          },
          'image/png',
          1
        );
      });
    },
    [isDownloading]
  );

  return {
    downloadCanvas,
    isDownloading,
    error,
  };
};
