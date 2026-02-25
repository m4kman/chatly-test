import type { FC } from 'react';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { StartNewIcon } from '@repo/icons/start-new-icon';
import { Button } from '@repo/ui/button';
import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { useDocsInspirationFullView } from './use-docs-inspirations-full-view';

interface DocsInspirationFullViewProps {
  onOpenChange: () => void;
  selectedTemplate: DocsTemplate | null;
}

export const DocsInspirationFullView: FC<DocsInspirationFullViewProps> = ({
  onOpenChange,
  selectedTemplate,
}) => {
  const {
    requiredWidth,
    requiredHeight,
    imageRef,
    isFullViewOpen,
    handleCreateRevisionFromTemplate,
    blurHashDataUrl,
  } = useDocsInspirationFullView({
    aspectRatio: selectedTemplate?.aspect_ratio ?? '0:0',
    blurhash: selectedTemplate?.blurhash ?? '',
  });
  if (!selectedTemplate) return null;
  return (
    <Dialog open={isFullViewOpen} onOpenChange={onOpenChange}>
      <DialogContent className="flex size-fit flex-col items-center justify-center rounded-none border-none bg-transparent pb-6">
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Docs Inspiration Full View"
          description="Docs Inspiration Full View"
        />
        <div className="relative flex h-dvh w-screen flex-col items-center justify-center">
          <DialogCloseButton className="absolute top-[19px] right-2" />
          <div className="flex flex-col items-center justify-center gap-3">
            <div
              ref={imageRef}
              className="relative m-0 block overflow-hidden rounded-lg p-0"
              style={{
                width: `${requiredWidth}px`,
                height: `${requiredHeight}px`,
              }}
            >
              <Image
                alt={selectedTemplate.title}
                src={getCDNUrl(selectedTemplate.image)}
                placeholder="blur"
                blurDataURL={blurHashDataUrl ?? undefined}
                fill
              />
              <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between bg-linear-to-t from-black/80 to-transparent px-6 pt-12 pb-6">
                <p className="light text-heading-md font-medium text-inverse">
                  {selectedTemplate.title}
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  shape="pill"
                  onClick={() =>
                    handleCreateRevisionFromTemplate(selectedTemplate)
                  }
                  className="shrink-0"
                >
                  <StartNewIcon />
                  Reuse Template
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
