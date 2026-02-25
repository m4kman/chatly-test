'use client';

import { useEffect, useState } from 'react';

interface DebounceOptions<T> {
  value: T;
  delay: number;
}

export const useDebounce = <T>({ value, delay }: DebounceOptions<T>) => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Explicitly check for 0, otherwise it will make setTimeout as setImmediate
    if (delay === 0) {
      setDebouncedValue(value);
      return;
    }
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
