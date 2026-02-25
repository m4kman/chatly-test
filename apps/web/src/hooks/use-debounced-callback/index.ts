'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * Returns a debounced version of the callback that delays execution
 * until after `delay` milliseconds have passed since the last call.
 *
 * Unlike useDebounce (which debounces a value), this debounces the action itself.
 */
export const useDebouncedCallback = <
  T extends (...args: Parameters<T>) => void,
>(
  callback: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay]
  );

  return debouncedCallback;
};
