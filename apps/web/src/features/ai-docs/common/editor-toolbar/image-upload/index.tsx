import type { FC } from 'react';
import { ImageUploadRoundIcon } from '@repo/icons/image-upload-round-icon';
import { Button } from '@repo/ui/button';

import { useImageUpload } from './use-image-upload';

export const ImageUpload: FC = () => {
  const { openFilePicker } = useImageUpload();

  return (
    <Button
      variant="icon-ghost"
      size="icon-xs"
      className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
      onClick={openFilePicker}
    >
      <ImageUploadRoundIcon />
    </Button>
  );
};
