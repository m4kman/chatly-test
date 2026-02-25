import type { VirtualItem } from '@tanstack/react-virtual';
import type { FC, RefObject } from 'react';

import type { Feed } from '@/types/strapi/feed';
import { Masonry } from '@/components/masonry';
import { useMasonryPositions } from '@/hooks/use-masonry-positions';

import { InspirationFullView } from './inspiration-full-view';
import { ImageCard } from './inspiration-image-card';
import { useImageGenInspirationsGrid } from './use-image-gen-inspirations-grid';

interface ImageGenPresetsInspirationsGrid {
  data: Feed[] | undefined;
  virtualizedContainerRef: React.RefObject<HTMLDivElement | null>;
  virtualItems: VirtualItem[];
  containerRef: RefObject<HTMLDivElement | null>;
}

export const ImageGenInspirationsGrid: FC<ImageGenPresetsInspirationsGrid> = ({
  data,
  virtualizedContainerRef,
  virtualItems,
  containerRef,
}) => {
  const { handleSelectImage, selectedImage, cols } =
    useImageGenInspirationsGrid();
  const { getTotalHeight, getItemPosition } = useMasonryPositions({
    items:
      data?.map((asset) => ({
        aspectRatio: asset.aspect_ratio,
        assetId: asset.id,
      })) ?? [],
    virtualizedContainerRef,
    lanes: cols,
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
            const asset = data?.[item.index];
            if (!asset) return null;

            const position = getItemPosition(item.index);
            return (
              // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
              <div
                key={asset?.id ?? ''}
                style={{
                  position: 'absolute',
                  ...position,
                }}
                data-index={item.index}
                onClick={() => handleSelectImage(asset)}
              >
                <ImageCard asset={asset} />
              </div>
            );
          })}
      </Masonry>
      {selectedImage && (
        <InspirationFullView
          onOpenChange={() => handleSelectImage(null)}
          selectedImage={selectedImage}
          containerRef={containerRef}
        />
      )}
    </>
  );
};
