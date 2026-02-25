import type { GroupedAssetStatus } from '@/services/asset-services/asset-services.types';

import { useMemo } from 'react';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';

export const useImageGeneratedAssetList = ({
  chatAssets,
}: {
  chatAssets: GroupedAssetStatus;
}) => {
  const { currentAspectRatio } = useImageGenConfigContext();

  const rows = useMemo(() => {
    const allAssets = Object.values(chatAssets).flat();
    return Array.from({ length: Math.ceil(allAssets.length / 2) }, (_, i) =>
      allAssets.slice(i * 2, i * 2 + 2)
    );
  }, [chatAssets]);

  return { rows, currentAspectRatio };
};
