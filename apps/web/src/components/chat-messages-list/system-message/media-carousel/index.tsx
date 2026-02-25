import { ArrowLeftIcon } from '@repo/icons/arrow-left';
import { ArrowRight } from '@repo/icons/arrow-right';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import ClassNames from 'embla-carousel-class-names';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/carousel';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { YouTubeVideoPlayer } from '@/components/youtube-video-player';

import { ImagePreviewTitle } from '../../image-preview/image-preview-content/image-preview-title';

import { MediaCarouselImage } from './media-carousal-image';
import { useSystemMessageMediaCarousel } from './use-system-message-media-carousel';

export const SystemMessageMediaCarousel = () => {
  const {
    index: initialIndex,
    isDialogOpen,
    items,
    type,
    setIsDialogOpen,
    setCarouselApi,
    currentIndex,
  } = useSystemMessageMediaCarousel();

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogContent
        showOverlay={false}
        className="flex size-full max-h-full max-w-full flex-col items-center justify-center overflow-hidden rounded-none border-none bg-black ring-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          title="Media Full View Carousel"
          description="Shows a carousel of images and videos"
          variant={VisuallyHiddenItemVariant.Dialog}
        />
        {type === 'image' &&
          items[currentIndex] &&
          items[currentIndex].siteUrl &&
          items[currentIndex].title && (
            <ImagePreviewTitle
              siteUrl={items[currentIndex].siteUrl ?? ''}
              title={items[currentIndex].title}
              messageId=""
            />
          )}
        <Carousel
          tabIndex={0}
          className="scrollbar-none flex size-full items-center justify-center focus:outline-hidden"
          opts={{
            startIndex: initialIndex,
            align: 'center',
            containScroll: false,
          }}
          setApi={setCarouselApi}
          plugins={[
            ClassNames({
              snapped: 'opacity-100!',
            }),
          ]}
        >
          <CarouselContent viewportClassName="w-full">
            {items.length > 0 &&
              items?.map(({ url, title }) => (
                <CarouselItem
                  key={url}
                  className={cn(
                    'flex items-center justify-center opacity-50 first:ml-[12.5%] last:mr-[12.5%] tablet:basis-3/4 tablet:pl-4 desktop:pl-32 xl:pl-56',
                    {
                      'pt-8': type === 'image',
                    }
                  )}
                >
                  {type === 'image' ? (
                    <MediaCarouselImage url={url} title={title} />
                  ) : (
                    <YouTubeVideoPlayer
                      title={title}
                      src={url}
                      className="aspect-video"
                    />
                  )}
                </CarouselItem>
              ))}
          </CarouselContent>
          <CarouselPrevious
            className="left-8 z-10 translate-y-0 bg-fill-secondary-hover text-primary"
            renderIcon={<ArrowLeftIcon />}
          />
          <CarouselNext
            className="right-8 z-10 translate-y-0 bg-fill-secondary-hover text-primary"
            renderIcon={<ArrowRight />}
          />
        </Carousel>
        <div className="absolute top-8 left-8 z-100 flex items-center gap-4">
          <span className="text-label-xl text-secondary">
            {currentIndex + 1}/{items.length}
          </span>
        </div>
        <div className="absolute top-8 right-8 z-100 flex items-center gap-4">
          <DialogClose className="size-7 cursor-pointer focus:ring-0" asChild>
            <Button
              variant="ghost"
              size="none"
              className="size-7 border-none bg-transparent ring-0 hover:bg-transparent active:bg-transparent"
            >
              <XIcon className="size-full text-inverse-fixed" />
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};
