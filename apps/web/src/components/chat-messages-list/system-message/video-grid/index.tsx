import type { FC } from 'react';
import type { CitationMessage } from '@/types/chat';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { cn } from '@repo/ui/cn';

import { useCallback } from 'react';

import { useChatMediaCarouselStore } from '@/stores/chat-media-carousel-store';
import { VideoThumbnail } from './video-thumbnail';

interface SystemMessageVideoGridProps {
  videos: CitationMessage[];
}

export const SystemMessageVideoGrid: FC<SystemMessageVideoGridProps> = ({
  videos,
}) => {
  const { setItems, setIndex, setType } = useChatMediaCarouselStore();
  const openDialog = useDialogStore((state) => state.openDialog);

  const openChatMediaCarouselDialog = useCallback(() => {
    openDialog(DialogName.CHAT_MEDIA_CAROUSEL);
  }, [openDialog]);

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
    <div
      className={cn(
        'mt-4 mb-3 flex size-full min-w-0 flex-1 gap-1 overflow-x-auto',
        {
          'h-[288px]': videos.length === 1,
        }
      )}
    >
      {videos.slice(0, 3).map((video, index) => (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
        <div
          key={video.url}
          onClick={() => handleVideoClick(index)}
          className={cn(
            'h-[126px] w-[224px] min-w-[224px] flex-1 cursor-pointer overflow-hidden tablet:max-w-[224px] desktop-sm:h-[135px] desktop-sm:w-[240px] desktop-sm:max-w-[240px]',
            {
              'h-[135px] w-[311px] tablet:h-[288px] tablet:w-[512px] tablet:max-w-[512px] desktop-sm:h-[288px] desktop-sm:w-[512px] desktop-sm:max-w-[512px]':
                videos.length === 1,
            }
          )}
        >
          <VideoThumbnail key={video.url} src={video.url} title={video.title} />
        </div>
      ))}
    </div>
  );
};
