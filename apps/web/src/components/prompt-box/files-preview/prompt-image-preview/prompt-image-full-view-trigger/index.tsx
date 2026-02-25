import type { FC } from 'react';
import type { PromptImagePreviewProps } from '../prompt-image-preview.types';
import { CircularProgress } from '@repo/ui/circular-progress';
import { DialogTrigger } from '@repo/ui/dialog';
import { WithTooltip } from '@repo/ui/tooltip';

import Image from 'next/image';

export const PromptImageFullViewTrigger: FC<PromptImagePreviewProps> = ({
  name,
  isUploading,
  imageUrl,
  uploadProgress = 0,
}) => {
  return (
    <WithTooltip content={name} showArrow={false}>
      <DialogTrigger asChild>
        <div className="relative flex size-20 cursor-pointer items-center gap-2 overflow-hidden rounded-2xl border border-primary">
          {isUploading && <div className="absolute inset-0 bg-black/50" />}
          <div className="size-full overflow-hidden bg-primary">
            <Image
              src={imageUrl}
              alt={name}
              width={80}
              height={80}
              className="size-full object-cover"
            />
          </div>
          {isUploading && (
            <CircularProgress
              className="absolute inset-0 mx-auto my-auto size-8 text-inverse-fixed"
              value={uploadProgress}
            />
          )}
        </div>
      </DialogTrigger>
    </WithTooltip>
  );
};
