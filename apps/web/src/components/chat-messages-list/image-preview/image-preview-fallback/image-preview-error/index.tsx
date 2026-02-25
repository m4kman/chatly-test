import type { FC } from 'react';
import { ImageErrorIcon } from '@repo/icons/image-error-icon';

export const ImagePreviewError: FC = () => {
  return (
    <span className="flex size-full flex-col items-center justify-center gap-3 bg-surface-secondary">
      <ImageErrorIcon className="size-6 text-primary" />
      <span className="flex flex-col items-center justify-center text-label-sm text-secondary">
        <span className="text-center">The image could not be generated.</span>
        <span className="text-center">Please try again.</span>
      </span>
    </span>
  );
};
