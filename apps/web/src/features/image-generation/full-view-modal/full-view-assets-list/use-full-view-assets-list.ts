import { useQueryState } from 'nuqs';
import { useCallback, useEffect } from 'react';

import { useImageFullViewModalContext } from '@/contexts/image-full-view-modal-context';

export const useFullViewAssetsList = () => {
  const { chatAssets } = useImageFullViewModalContext();
  const [queryId, setQueryId] = useQueryState('id');

  const handleAssetClick = useCallback(
    (id: string) => {
      setQueryId(id);
    },
    [setQueryId]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        const allAssets = Object.values(chatAssets).flat();
        if (event.key === 'ArrowUp') {
          setQueryId((prev) => {
            if (!prev || allAssets.length === 0) {
              return allAssets[allAssets.length - 1]?.id ?? null;
            }
            const currentIndex = allAssets.findIndex(
              (asset) => asset.id === prev
            );
            const newIndex =
              currentIndex > 0 ? currentIndex - 1 : allAssets.length - 1;
            return allAssets[newIndex]?.id ?? prev;
          });
        } else if (event.key === 'ArrowDown') {
          setQueryId((prev) => {
            if (!prev || allAssets.length === 0) {
              return allAssets[0]?.id ?? null;
            }
            const currentIndex = allAssets.findIndex(
              (asset) => asset.id === prev
            );
            const newIndex =
              currentIndex < allAssets.length - 1 ? currentIndex + 1 : 0;
            return allAssets[newIndex]?.id ?? prev;
          });
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [chatAssets, setQueryId]);

  return { chatAssets, handleAssetClick, queryId };
};
