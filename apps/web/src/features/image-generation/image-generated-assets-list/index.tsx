import type { FC } from 'react';
import type { GroupedAssetStatus } from '@/services/asset-services/asset-services.types';
import { Skeleton } from '@repo/ui/skeleton';

import { LayoutGroup, motion } from 'motion/react';
import { ImageGenStatus } from '@/types/image-generation';

import { ImageGeneratedAsset } from '../image-generated-asset';
import { useImageGeneratedAssetList } from './use-image-generated-asset-list';

interface ImageGeneratedAssetsListProps {
  data: GroupedAssetStatus;
}

export const ImageGeneratedAssetsList: FC<ImageGeneratedAssetsListProps> = ({
  data: chatAssets,
}) => {
  const { rows, currentAspectRatio } = useImageGeneratedAssetList({
    chatAssets,
  });

  return (
    <LayoutGroup>
      <div className="relative flex h-full w-full flex-col pt-4">
        {rows.map((rowAssets) => (
          <div
            key={rowAssets[0].message_id}
            className="grid w-full grid-cols-2 justify-center gap-x-2 pb-2"
          >
            {rowAssets.map((asset) => (
              <div
                key={asset.id}
                className="relative size-full"
                style={{
                  aspectRatio: asset.parameters.aspect_ratio
                    ? asset.parameters.aspect_ratio[0].replace(':', '/')
                    : currentAspectRatio.value.replace(':', '/'),
                }}
              >
                <motion.div
                  initial={{ height: '0%', opacity: 0 }}
                  animate={{ height: '100%', opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    ease: [0.55, 0.085, 0.68, 0.53],
                  }}
                  className="absolute inset-0 -z-10"
                >
                  <Skeleton
                    className="size-full rounded-lg bg-surface-secondary duration-1000 will-change-transform"
                    style={{
                      aspectRatio: asset.parameters.aspect_ratio
                        ? asset.parameters.aspect_ratio[0].replace(':', '/')
                        : currentAspectRatio.value.replace(':', '/'),
                    }}
                  />
                </motion.div>

                {asset.message === ImageGenStatus.FINISHED && (
                  <ImageGeneratedAsset
                    assetSource={asset.source_id}
                    assetId={asset.id}
                    assetUrl={asset.url.generation[0]}
                    thumbnailUrl={asset.url.thumbnail[0]}
                    messageId={asset.message_id}
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </LayoutGroup>
  );
};
