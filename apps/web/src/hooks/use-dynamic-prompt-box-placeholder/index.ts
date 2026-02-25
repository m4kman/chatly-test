import { useEffect, useState } from 'react';

import { useIsTablet } from '../media-query';

interface UseDynamicPromptBoxPlaceholderProps {
  promptBoxPlaceholders: string[];
}

const DEFAULT_PLACEHOLDER = 'Ask anything...';

export const useDynamicPromptBoxPlaceholder = ({
  promptBoxPlaceholders,
}: UseDynamicPromptBoxPlaceholderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isTablet = useIsTablet();

  useEffect(() => {
    if (!isTablet || promptBoxPlaceholders.length <= 1) return undefined;

    const interval = setInterval(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % promptBoxPlaceholders.length
      );
    }, 8000);

    return () => clearInterval(interval);
  }, [isTablet, promptBoxPlaceholders.length]);

  const index = isTablet ? currentIndex : 0;

  return promptBoxPlaceholders[index] ?? DEFAULT_PLACEHOLDER;
};
