import type { Feed } from '@/types/strapi/feed';
import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useVirtualizer } from '@tanstack/react-virtual';

import { useCallback } from 'react';
import { useInspirationsVirtualizerScrollMargin } from '@/hooks/use-inspiration-virtualizer-scroll-margin';

interface UseInspirationVirtualizerProps {
  data: Feed[];
  cols: number;
}
export const useInspirationVirtualizer = ({
  data,
  cols,
}: UseInspirationVirtualizerProps) => {
  const { scrollMargin } = useInspirationsVirtualizerScrollMargin();

  const getScrollElement = useCallback(() => {
    return typeof window !== 'undefined'
      ? document.getElementById(DOM_ELEMENT_IDS.APP_LAYOUT)
      : null;
  }, []);

  const virtualizer = useVirtualizer({
    count: data?.length ?? 0,
    estimateSize: () => 300,
    getScrollElement,
    scrollMargin,
    getItemKey: (index) => data?.[index]?.id ?? '',
    lanes: cols,
    overscan: 100,
  });

  const virtualItems = virtualizer.getVirtualItems();
  return {
    virtualizer,
    virtualItems,
    scrollMargin,
  };
};
