import type { VirtualItem } from '@tanstack/react-virtual';
import type { FC, RefObject } from 'react';

import type { DocsTemplate } from '@/types/strapi/docs-template';
import { Button } from '@repo/ui/button';
import { Masonry } from '@/components/masonry';

import { useMasonryPositions } from '@/hooks/use-masonry-positions';
import { CreateBlankCard } from './create-blank-card';
import { DocsInspirationFullView } from './docs-inspiration-full-view';
import { useDocsInspirationFullView } from './docs-inspiration-full-view/use-docs-inspirations-full-view';
import { TemplateCard } from './template-card';
import { useDocsInspirationsGrid } from './use-docs-inspirations-grid';

interface DocsInspirationsGridProps {
  selectedCategory: string;
  data: DocsTemplate[] | undefined;
  virtualizedContainerRef: RefObject<HTMLDivElement | null>;
  virtualItems: VirtualItem[];
}

export const DocsInspirationsGrid: FC<DocsInspirationsGridProps> = ({
  selectedCategory,
  data,
  virtualizedContainerRef,
  virtualItems,
}) => {
  const { cols, createRevisionHandler, selectedTemplate, setSelectedTemplate } =
    useDocsInspirationsGrid();

  const { handleCreateRevisionFromTemplate, isLoading: isCreatingRevision } =
    useDocsInspirationFullView({
      aspectRatio: selectedTemplate?.aspect_ratio ?? '0:0',
      blurhash: selectedTemplate?.blurhash ?? '',
    });

  const includeCreateBlank = selectedCategory === 'All';
  const { getTotalHeight, getItemPosition } = useMasonryPositions({
    items: [
      ...(includeCreateBlank
        ? [{ aspectRatio: '1:1', assetId: 'create-blank' }]
        : []),
      ...(data?.map((template) => ({
        aspectRatio: template.aspect_ratio,
        assetId: template.id,
      })) ?? []),
    ],
    virtualizedContainerRef,
    lanes: cols,
    gap: 16,
  });
  return (
    <>
      <Masonry
        virtualizedContainerRef={virtualizedContainerRef}
        style={{
          height: getTotalHeight(),
          minHeight: '100dvh',
        }}
      >
        {virtualItems.length > 0 &&
          virtualItems.map((item) => {
            if (includeCreateBlank && item.index === 0) {
              const position = getItemPosition(0);
              if (!position) return null;
              return (
                <CreateBlankCard
                  key="create-blank"
                  position={position}
                  createRevisionHandler={createRevisionHandler}
                />
              );
            }

            const templateIndex = includeCreateBlank
              ? item.index - 1
              : item.index;
            const template = data?.[templateIndex];
            if (!template) return null;

            const position = getItemPosition(item.index);
            if (!position) return null;
            return (
              <Button
                className="p-0"
                variant="ghost"
                key={template?.id ?? ''}
                style={{
                  position: 'absolute',
                  ...position,
                }}
                disabled={isCreatingRevision}
                data-index={item.index}
                onClick={() => handleCreateRevisionFromTemplate(template)}
              >
                <TemplateCard template={template} />
              </Button>
            );
          })}
      </Masonry>
      {selectedTemplate && (
        <DocsInspirationFullView
          selectedTemplate={selectedTemplate}
          onOpenChange={() => setSelectedTemplate(null)}
        />
      )}
    </>
  );
};
