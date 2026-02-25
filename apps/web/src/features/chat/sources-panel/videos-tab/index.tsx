import type { FC } from 'react';
import type { SystemWebSearchResult } from '@/types/chat';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useCallback } from 'react';
import { VideoThumbnail } from '@/components/chat-messages-list/system-message/video-grid/video-thumbnail';
import { useChatMediaCarouselStore } from '@/stores/chat-media-carousel-store';

interface VideosTabProps {
  videos: SystemWebSearchResult[];
}

export const VideosTab: FC<VideosTabProps> = ({ videos }) => {
  const openDialog = useDialogStore((state) => state.openDialog);
  const openChatMediaCarouselDialog = useCallback(() => {
    openDialog(DialogName.CHAT_MEDIA_CAROUSEL);
  }, [openDialog]);
  const { setItems, setIndex, setType } = useChatMediaCarouselStore();

  const handleVideoClick = useCallback(
    (clickedIndex: number) => {
      setItems(videos);
      setIndex(clickedIndex);
      setType('video');
      openChatMediaCarouselDialog();
    },
    [openChatMediaCarouselDialog, setIndex, setItems, setType, videos]
  );

  return (
    <div className="flex w-full flex-wrap gap-2 px-3 pt-4 desktop-sm:flex-col desktop-sm:px-0">
      {videos.map((video, index) => (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
        <div
          key={video.url}
          onClick={() => handleVideoClick(index)}
          className="w-full"
        >
          <VideoThumbnail
            key={video.url}
            src={video.url}
            title={video.title}
            className="aspect-video h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
};
