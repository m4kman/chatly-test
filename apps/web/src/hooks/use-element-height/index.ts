'use client';

import { useCallback, useEffect, useState } from 'react';

export const useElementHeight = <T extends HTMLElement>(): {
  ref: (instance: T | null) => void;
  height: number | null;
} => {
  const [element, setElement] = useState<T | null>(null);
  const [height, setHeight] = useState<number | null>(null);

  const ref = useCallback((instance: T | null) => {
    setElement(instance);
  }, []);

  useEffect(() => {
    if (!element) {
      setHeight(null);
      return undefined;
    }

    const updateHeight = () =>
      setHeight(element.getBoundingClientRect().height);

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => observer.disconnect();
  }, [element]);

  return { ref, height };
};
