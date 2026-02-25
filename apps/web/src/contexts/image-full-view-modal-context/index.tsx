import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { GroupedAssetStatus } from '@/services/asset-services/asset-services.types';

import { createContext, use, useMemo } from 'react';
import { useGetAssetStatus } from '@/hooks/assets';

interface ImageFullViewModal {
  chatAssets: GroupedAssetStatus;
}

interface ImageFullViewModalProviderProps extends PropsWithChildren {
  id: string;
}

export const ImageFullViewModalContext =
  createContext<ImageFullViewModal | null>(null);

export const ImageFullViewModalProvider: FC<
  ImageFullViewModalProviderProps
> = ({ id, children }) => {
  const { data: chatAssets } = useGetAssetStatus({ id, type: 'chat' });

  const value = useMemo(
    () => ({
      chatAssets: chatAssets || {},
    }),
    [chatAssets]
  );

  return (
    <ImageFullViewModalContext value={value}>
      {children}
    </ImageFullViewModalContext>
  );
};

export const useImageFullViewModalContext = () => {
  const context = use(ImageFullViewModalContext);

  if (!context) {
    throw new Error(
      'useImageFullViewModalContext must be used within ImageFullViewModalProvider'
    );
  }

  return context;
};
