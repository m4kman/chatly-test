import { useState } from 'react';

import { useIsDesktopSmall } from '@/hooks/media-query';

export const useHistoryHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktopSmall = useIsDesktopSmall();

  return {
    isOpen,
    setIsOpen,
    isDesktopSmall,
  };
};
