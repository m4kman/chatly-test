import { useState } from 'react';

import { useIsDesktopSmall } from '@/hooks/media-query';

export const useFooterAnimatedCTA = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const isDesktopSmall = useIsDesktopSmall();

  const handleMouseEnter = () => {
    if (!isDesktopSmall) return;
    setIsAnimatingOut(false);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!isDesktopSmall) return;
    setIsHovered(false);
    setIsAnimatingOut(true);
  };

  const handleAnimationEnd = () => {
    if (!isDesktopSmall) return;
    if (isAnimatingOut) {
      setIsAnimatingOut(false);
    }
  };

  return {
    isHovered,
    isAnimatingOut,
    handleMouseEnter,
    handleMouseLeave,
    handleAnimationEnd,
  };
};
