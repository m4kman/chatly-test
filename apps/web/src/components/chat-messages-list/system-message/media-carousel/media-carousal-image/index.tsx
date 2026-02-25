import type { FC } from 'react';
import { generateId } from '@repo/utils/generate-id';

import { ImagePreviewContent } from '@/components/chat-messages-list/image-preview/image-preview-content';
import { useImagePreview } from '@/components/chat-messages-list/image-preview/use-image-preview';

interface MediaCarouselImageProps {
  url: string;
  title: string;
}
export const MediaCarouselImage: FC<MediaCarouselImageProps> = ({
  url,
  title,
}) => {
  const { width, isInProgress, handleImageDownload, aspectRatio } =
    useImagePreview({
      src: url,
      messageId: generateId(),
    });

  return (
    <ImagePreviewContent
      src={url}
      title={title}
      type="system_image"
      messageId={generateId()}
      aspectRatio={aspectRatio ?? '1/1'}
      width={width ?? undefined}
      handleImageDownload={handleImageDownload}
      isInProgress={isInProgress}
      isSourcePanel
      isDownload={false}
    />
  );
};
