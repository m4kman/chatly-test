import { NAV_BAR_HEIGHT } from '@repo/constants/navbar';
import { useEffect, useRef, useState } from 'react';

import { extractHeadingsFromMarkdown } from '@/utils/markdown';

export const useBlogBody = (body: string) => {
  const headings = extractHeadingsFromMarkdown(body);
  const [currentHeading, setCurrentHeading] = useState<string | undefined>(
    undefined
  );
  const prevHeadingRef = useRef<string | undefined>(undefined);

  const handleHeadingClick = (heading: string) => {
    const headingElement = document.getElementById(heading);
    if (headingElement) {
      const elementPosition = headingElement.offsetTop - NAV_BAR_HEIGHT;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const headingElements = document.querySelectorAll(
        'h1, h2, h3, h4, h5, h6'
      );

      let currentHeadingElement: Element | null = null;

      for (let i = headingElements.length - 1; i >= 0; i--) {
        const element = headingElements[i] as HTMLElement;
        const elementPosition = element.offsetTop - NAV_BAR_HEIGHT;

        if (scrollPosition >= elementPosition) {
          currentHeadingElement = element;
          break;
        }
      }

      const newCurrentHeading = currentHeadingElement?.id || undefined;

      if (newCurrentHeading !== prevHeadingRef.current && newCurrentHeading) {
        prevHeadingRef.current = newCurrentHeading;
        setCurrentHeading(newCurrentHeading);
      }
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return {
    headings,
    handleHeadingClick,
    currentHeading,
  };
};
