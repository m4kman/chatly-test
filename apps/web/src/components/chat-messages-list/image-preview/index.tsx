import type { FC } from 'react';
import type { ImagePreviewProps } from './image-preview.types';
import { cn } from '@repo/ui/cn';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from '@repo/ui/dialog';

import { useEffect } from 'react';
import { toast } from '@/components/toast';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { VisuallyHiddenItems } from '../../visually-hidden-items';
import { ImagePreviewContent } from './image-preview-content';
import { ImagePreviewTrigger } from './image-preview-trigger';
import { useImagePreview } from './use-image-preview';

export const ImagePreview: FC<ImagePreviewProps> = ({
  src,
  messageId,
  title,
  type,
  className,
  isSourcePanel,
  placeholder,
  isDownload = true,
}) => {
  const {
    width,
    isPortrait,
    isLandscape,
    aspectRatio,
    isInProgress,
    error,
    handleImageDownload,
    isLandingPageChat,
    isImageLoading,
    isImageError,
    showImageFallback,
  } = useImagePreview({ src, messageId });

  useEffect(() => {
    if (error) {
      toast.error('Failed to download the image');
    }
  }, [error]);

  if (!src) {
    return null;
  }

  return (
    <span
      className={cn(
        'flex w-full mobile:w-auto',
        {
          'pt-4 pb-6 last:pb-3': !isSourcePanel,
        },
        className
      )}
    >
      <Dialog>
        <DialogTrigger asChild>
          <ImagePreviewTrigger
            type={type}
            src={src}
            title={title}
            messageId={messageId}
            handleImageDownload={handleImageDownload}
            isInProgress={isInProgress}
            isImageLoading={isImageLoading}
            isImageError={isImageError}
            showImageFallback={showImageFallback}
            isSourcePanel={!!isSourcePanel}
            aspectRatio={aspectRatio ?? '1/1'}
            isPortrait={isPortrait}
            isLandscape={isLandscape}
            isDownload={isDownload}
            placeholder={placeholder}
          />
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay className="bg-black/85" />
          <DialogCloseButton
            className={cn(
              'dark pointer-events-auto absolute top-4 right-4 z-60 size-12 text-inverse-fixed *:size-6',
              {
                fixed: isLandingPageChat,
              }
            )}
          />
          <DialogContent
            className="flex items-center justify-center border-0 bg-transparent"
            style={{
              aspectRatio: aspectRatio ?? '1/1',
            }}
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <DialogHeader className="hidden">
              <DialogTitle />
            </DialogHeader>

            <VisuallyHiddenItems
              variant={VisuallyHiddenItemVariant.Dialog}
              title="Image Preview Dialog"
              description="This is a full image preview dialog where user can see the image in full size."
            />
            <ImagePreviewContent
              src={src}
              title={title}
              messageId={messageId}
              type={type}
              aspectRatio={aspectRatio ?? '1/1'}
              width={width ?? undefined}
              handleImageDownload={handleImageDownload}
              isInProgress={isInProgress}
              isDownload={isDownload}
            />
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </span>
  );
};
