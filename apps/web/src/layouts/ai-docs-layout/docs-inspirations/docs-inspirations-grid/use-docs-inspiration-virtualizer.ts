import type { DocsTemplate } from '@/types/strapi/docs-template';
import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useVirtualizer } from '@tanstack/react-virtual';

import { useCallback } from 'react';
import { useInspirationsVirtualizerScrollMargin } from '@/hooks/use-inspiration-virtualizer-scroll-margin';

interface UseDocsInspirationVirtualizerProps {
  data: DocsTemplate[];
  cols: number;
  selectedCategory: string;
  gap?: number;
}
export const useDocsInspirationVirtualizer = ({
  data,
  cols,
  selectedCategory,
  gap = 16,
}: UseDocsInspirationVirtualizerProps) => {
  const { scrollMargin } = useInspirationsVirtualizerScrollMargin();

  const getScrollElement = useCallback(() => {
    return document.getElementById(DOM_ELEMENT_IDS.APP_LAYOUT);
  }, []);

  const includeCreateBlank = selectedCategory === 'All';
  const count = (data?.length ?? 0) + (includeCreateBlank ? 1 : 0);

  const getItemKey = useCallback(
    (index: number) => {
      if (includeCreateBlank && index === 0) {
        return 'create-blank';
      }
      const templateIndex = includeCreateBlank ? index - 1 : index;
      return data?.[templateIndex]?.id ?? '';
    },
    [includeCreateBlank, data]
  );

  const virtualizer = useVirtualizer({
    count,
    estimateSize: () => 300 + gap,
    getScrollElement,
    scrollMargin,
    getItemKey,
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
