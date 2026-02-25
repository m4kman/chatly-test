import { useCallback, useMemo } from 'react';

import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useGetAssetStatus } from '@/hooks/assets';
import { ImageGenStatus } from '@/types/image-generation';

export const useImageGenerationMessage = (messageId: string) => {
  const { chatId, scrollContainerRef, regenerateMessage, loading } =
    useImageGenContext();

  const { data } = useGetAssetStatus({
    id: chatId,
    type: 'chat',
  });

  const messageAssets = useMemo(
    () => (data ?? {})[messageId],
    [data, messageId]
  );

  const hasFinishedGeneration = useMemo(
    () =>
      !!messageAssets &&
      messageAssets.length > 0 &&
      messageAssets?.every(
        (asset) => asset.message === ImageGenStatus.FINISHED
      ),
    [messageAssets]
  );

  const handleScrollToMessage = useCallback(() => {
    if (!scrollContainerRef.current) return;

    const targetElements: NodeListOf<HTMLElement> =
      scrollContainerRef.current.querySelectorAll(
        `[data-message-id="${messageId}"]`
      );

    if (targetElements.length === 0) return;

    targetElements[0].scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });

    targetElements.forEach((el) => {
      el.style.transition = 'outline 0.3s ease';
      el.style.outline = '2px solid rgba(var(--bg-fill-brand))';
      el.style.borderRadius = '0.7rem';

      setTimeout(() => {
        el.style.transition = '';
        el.style.outline = '';
        el.style.borderRadius = '';
      }, 2000);
    });
  }, [scrollContainerRef, messageId]);

  return {
    data,
    messageAssets,
    hasFinishedGeneration,
    handleScrollToMessage,
    regenerateMessage,
    loading,
  };
};
