import type { FC } from 'react';
import type { SystemWebSearchResult } from '@/types/chat';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { generateId } from '@repo/utils/generate-id';

import { useCallback } from 'react';
import { ImagePreviewTrigger } from '@/components/chat-messages-list/image-preview/image-preview-trigger';
import { useChatMediaCarouselStore } from '@/stores/chat-media-carousel-store';

interface ImagesTabProps {
  images: SystemWebSearchResult[];
}

export const ImagesTab: FC<ImagesTabProps> = ({ images }) => {
  const openDialog = useDialogStore((state) => state.openDialog);
  const openChatMediaCarouselDialog = useCallback(() => {
    openDialog(DialogName.CHAT_MEDIA_CAROUSEL);
  }, [openDialog]);
  const { setItems, setIndex, setType } = useChatMediaCarouselStore();

  const handleImageClick = useCallback(
    (clickedIndex: number) => {
      const imagesData = images.map((img) => ({
        url: img.content,
        title: img.title,
        siteUrl: img.url,
      }));
      setItems(imagesData);
      setIndex(clickedIndex);
      setType('image');
      openChatMediaCarouselDialog();
    },
    [openChatMediaCarouselDialog, setIndex, setItems, setType, images]
  );

  return (
    <div className="flex flex-wrap gap-2 pt-4 pl-3 desktop-sm:pl-0">
      {images.map((img, index) => (
        <ImagePreviewTrigger
          type="system_image"
          key={img.content}
          src={img.content}
          title={img.title}
          messageId={generateId()}
          isSourcePanel
          aspectRatio="1/1"
          isPortrait={false}
          isLandscape={false}
          isImageLoading={false}
          isImageError={false}
          showImageFallback={false}
          isInProgress={false}
          handleImageDownload={() => {}}
          onClick={handleImageClick}
          index={index}
          isDownload={false}
        />
      ))}
    </div>
  );
};
