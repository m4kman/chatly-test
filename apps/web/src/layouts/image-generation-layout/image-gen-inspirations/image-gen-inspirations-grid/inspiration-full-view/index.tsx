import type { FC, RefObject } from 'react';
import type { Feed } from '@/types/strapi/feed';
import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';
import { getCDNUrl } from '@repo/utils/cdn';
import { motion } from 'motion/react';

import Image from 'next/image';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { ImageInspirationFullViewWrapper } from '@/features/image-generation/image-inspiration-full-view-wrapper';
import { ImageInspirationFullViewActions } from '@/features/image-generation/image-inspiration-full-view-wrapper/image-inspiration-full-view-actions';
import { useIsLaptop } from '@/hooks/media-query';
import { useBlurhashStringToDataUrl } from '@/hooks/use-blurhash-string-to-data-url';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';

import { useInspirationFullView } from './use-inspiration-full-view';

interface InspirationFullViewProps {
  onOpenChange: (open: boolean) => void;
  selectedImage: Feed;
  containerRef: RefObject<HTMLDivElement | null>;
}

export const InspirationFullView: FC<InspirationFullViewProps> = ({
  onOpenChange,
  selectedImage,
  containerRef,
}) => {
  const {
    isFullViewOpen,
    requiredWidth,
    requiredHeight,
    showPromptBox,
    setShowPromptBox,
    imageRef,
    promptBoxRef,
    actionsRef,
    aspectRatioRef,
  } = useInspirationFullView({
    aspectRatio: selectedImage.aspect_ratio,
  });

  const isLaptop = useIsLaptop();

  const blurHash = useBlurhashStringToDataUrl(selectedImage.blurhash);

  return (
    <Dialog open={isFullViewOpen} onOpenChange={onOpenChange}>
      <DialogContent className="flex size-fit flex-col items-center justify-center rounded-none border-none bg-transparent pb-6">
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Inspiration Full View Modal"
          description="This modal displays the full view of the selected image inspiration."
        />
        <div className="relative flex h-dvh w-screen flex-col items-center justify-center">
          <DialogCloseButton className="absolute top-[19px] right-2" />
          <div className="flex flex-col items-center justify-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              layout
              className="flex items-center justify-center"
            >
              <div
                ref={imageRef}
                className="relative m-0 block overflow-hidden rounded-lg p-0"
                style={{
                  width: `${requiredWidth}px`,
                  height: `${requiredHeight}px`,
                }}
              >
                <Image
                  alt={selectedImage.prompt}
                  src={getCDNUrl(selectedImage.image)}
                  placeholder="blur"
                  blurDataURL={blurHash ?? undefined}
                  fill
                />
                {!showPromptBox && (
                  <ImageInspirationFullViewWrapper
                    setShowPromptBox={setShowPromptBox}
                    showActions={isLaptop}
                    selectedImage={selectedImage}
                    containerRef={containerRef}
                  />
                )}
              </div>
            </motion.div>
            {!showPromptBox && !isLaptop && (
              <ImageInspirationFullViewActions
                actionsRef={actionsRef}
                setShowPromptBox={setShowPromptBox}
                selectedImage={selectedImage}
                containerRef={containerRef}
              />
            )}
          </div>
          {showPromptBox && (
            <motion.div
              ref={promptBoxRef}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              className="flex w-full items-end justify-center pt-6"
            >
              <ImageGenPromptBox
                isInspirations
                aspectRatioRef={aspectRatioRef}
              />
            </motion.div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
