import type { FC, RefObject } from 'react';
import type { PromptImagePreviewProps } from './prompt-image-preview.types';
import { cn } from '@repo/ui/cn';
import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { useOnClickOutside } from 'usehooks-ts';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { PromptImageFullViewTrigger } from './prompt-image-full-view-trigger';

export const PromptImagePreview: FC<PromptImagePreviewProps> = ({
  imageUrl,
  name,
  isUploading = false,
  uploadProgress = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useOnClickOutside(imageRef as RefObject<HTMLImageElement>, () =>
    setIsOpen(false)
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <PromptImageFullViewTrigger
        name={name}
        imageUrl={imageUrl}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
      />
      <DialogContent
        className="flex size-full max-w-none items-center justify-center border-0 bg-transparent"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogCloseButton className="dark pointer-events-auto absolute top-4 right-4 z-60 size-12 text-inverse-fixed *:size-6" />
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Image Preview Dialog"
          description="This is a full image preview dialog where user can see the image in full size."
        />
        <div className="relative flex size-full max-h-[85vh] max-w-[90vw] items-center justify-center">
          <div
            className={cn(
              'relative flex size-full items-center justify-center overflow-hidden'
            )}
          >
            <Image
              ref={imageRef}
              src={imageUrl}
              alt={name}
              className="m-auto max-h-fit max-w-fit rounded-2xl object-contain"
              fill
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
