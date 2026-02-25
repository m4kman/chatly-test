import type { FC } from 'react';

import { Spinner } from '@/components/spinner';

interface ImagePreviewLoaderProps {
  placeholder?: string;
}

export const ImagePreviewLoader: FC<ImagePreviewLoaderProps> = ({
  placeholder = 'Generating Image',
}) => {
  return (
    <span className="flex size-full flex-col items-center justify-center gap-3 rounded-2xl bg-surface-secondary">
      <Spinner className="size-6 text-primary" />
      <span className="text-label-sm text-secondary">{placeholder}</span>
    </span>
  );
};
