'use client';

import { useEffect, useState } from 'react';

interface UsePageScrolledProps {
  threshold?: number;
}

export const useIsPageScrolled = ({
  threshold = 0.75,
}: UsePageScrolledProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return { isScrolled };
};
