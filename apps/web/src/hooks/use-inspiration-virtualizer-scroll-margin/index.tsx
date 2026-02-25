'use client';

import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useLayoutEffect, useMemo, useState } from 'react';

export const useInspirationsVirtualizerScrollMargin = () => {
  const [scrollMargin, setScrollMargin] = useState(0);

  useLayoutEffect(() => {
    const appLayout = document.getElementById(DOM_ELEMENT_IDS.APP_LAYOUT);
    const inspirationBody = document.getElementById(
      DOM_ELEMENT_IDS.INSPIRATION_BODY
    );

    if (!appLayout || !inspirationBody) return;

    const margin =
      inspirationBody.getBoundingClientRect().top -
      appLayout.getBoundingClientRect().top;

    setScrollMargin(margin);
  }, []);

  return useMemo(() => ({ scrollMargin }), [scrollMargin]);
};
