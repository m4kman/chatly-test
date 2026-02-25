'use client';

import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';
import Image from 'next/image';

import { ImageGenStatus } from '@/types/image-generation';

import { useFullViewAssetsList } from './use-full-view-assets-list';

export const FullViewAssetsList = () => {
  const { queryId, chatAssets, handleAssetClick } = useFullViewAssetsList();

  return (
    <div className="absolute inset-0 top-16 ml-auto hidden max-w-fit gap-2 overflow-hidden tablet:block">
      <div className="flex h-[calc(100%-60px)] flex-col justify-center">
        <div className="scrollbar-none flex h-fit max-h-[calc(100%-60px)] flex-col justify-start gap-2 overflow-y-auto">
          {Object.values(chatAssets)
            .flat()
            .map((asset) => {
              const isActive = queryId === asset.id;
              if (asset.message !== ImageGenStatus.FINISHED) return null;
              return (
                <motion.button
                  type="button"
                  key={asset.id}
                  id={asset.id}
                  animate={{
                    width: isActive ? 48 : 40,
                    height: isActive ? 48 : 40,
                    opacity: isActive ? 1 : 0.4,
                  }}
                  className={cn(
                    'relative mx-auto shrink-0 overflow-hidden rounded-lg border border-transparent px-2',
                    {
                      'rounded-[10px] border-tertiary px-0': isActive,
                    }
                  )}
                  onClick={() => handleAssetClick(asset.id)}
                >
                  <Image
                    fill
                    src={asset.url.variation[1]}
                    alt="Generated asset"
                    className="max-h-full max-w-full object-cover"
                  />
                </motion.button>
              );
            })}
        </div>
      </div>
    </div>
  );
};
