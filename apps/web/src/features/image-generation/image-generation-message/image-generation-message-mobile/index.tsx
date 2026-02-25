import type { FC } from 'react';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';
import Image from 'next/image';
import { useQueryState } from 'nuqs';

import { useCallback } from 'react';

import { ImageGenStatus } from '@/types/image-generation';
import { ImageGenerationStatus } from '../image-generation-status';

interface ImageGenerationStatusProps {
  isFinished?: boolean;
  data: AssetStatusReturnType['message'];
}

export const ImageGenerationMessageMobile: FC<ImageGenerationStatusProps> = ({
  isFinished,
  data,
}) => {
  const [, setQueryState] = useQueryState('id');

  const openDialog = useDialogStore((state) => state.openDialog);

  const handleAssetClick = useCallback(
    (assetId: string) => {
      setQueryState(assetId);
      openDialog(DialogName.FULL_VIEW_IMAGE_DIALOG);
    },
    [openDialog, setQueryState]
  );

  return (
    <div className="flex flex-col gap-3 tablet:hidden">
      <ImageGenerationStatus
        isFinished={isFinished}
        totalLength={data.length}
      />

      <div className="flex gap-2">
        {data.map((asset) => {
          if (asset.message !== ImageGenStatus.FINISHED)
            return (
              <Skeleton
                key={asset.id}
                className={cn(
                  'size-32 overflow-hidden rounded-xl border border-primary bg-surface-elevated duration-1000'
                )}
              />
            );

          return (
            <div
              key={asset.id}
              className={cn(
                'relative size-32 cursor-pointer overflow-hidden rounded-xl border border-primary'
              )}
            >
              <Image
                fill
                src={asset.url.thumbnail[0]}
                alt="Generated Asset thumbnail"
                className="-z-1 object-cover"
                onClick={() => handleAssetClick(asset.id)}
              />
              <button type="button" onClick={() => handleAssetClick(asset.id)}>
                {/* eslint-disable-next-line next/no-img-element */}
                <img
                  src={asset.url.generation[0]}
                  alt="Generated Asset full size"
                  className="size-32 object-cover"
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
