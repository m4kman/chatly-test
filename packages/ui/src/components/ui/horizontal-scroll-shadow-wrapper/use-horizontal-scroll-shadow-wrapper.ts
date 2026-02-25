import type { ScrollShadowVisibility } from '@nextui-org/scroll-shadow';
import { useRef, useState } from 'react';

import { BUTTON_SCROLL_DISTANCE } from './scroll-shadow-wrapper.constants';

type ArrowScrollDirection = Extract<ScrollShadowVisibility, 'left' | 'right'>;

export const useHorizontalScrollShadowWrapper = () => {
  const [visibility, setVisibility] = useState<ScrollShadowVisibility>('right');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  /**
   * Handles scrolling the container. At the moment, it scrolls left or right when scroll buttons are clicked
   * @param direction - The scroll direction, either 'left' or 'right'
   *
   * Add 'top' direction similar to 'left' when adding in vertical scroll buttons
   */
  const handleScrollButtonClick = (direction: ArrowScrollDirection) => {
    if (!scrollContainerRef.current) return;

    scrollContainerRef.current.scrollBy({
      left:
        direction === 'left' ? -BUTTON_SCROLL_DISTANCE : BUTTON_SCROLL_DISTANCE,
      behavior: 'smooth',
    });
  };

  return {
    visibility,
    setVisibility,
    scrollContainerRef,
    handleScrollButtonClick,
  };
};
