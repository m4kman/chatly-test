import type { HandOffType } from '@/types/ai-docs';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useCallback, useState } from 'react';

interface UseComingSoonCardProps {
  type: HandOffType.SHEETS | HandOffType.SLIDES;
}

export const useComingSoonCard = ({ type }: UseComingSoonCardProps) => {
  const handOffConfig = useRemoteConfigStoreContext(
    (state) => state.handOffConfig
  );
  const card = handOffConfig.cards[type];

  const [showCard, setShowCard] = useState(true);

  const onClose = useCallback(() => {
    setShowCard(false);
  }, []);

  return {
    showCard,
    onClose,
    title: card?.title,
    description: card?.description,
    image: card?.image,
  };
};
