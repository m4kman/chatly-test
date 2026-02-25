import { useEffect, useState } from 'react';
import { useCopyToClipboard } from 'usehooks-ts';

interface CopyWithStateReturn {
  showCopied: boolean;
  handleCopy: (content: string) => Promise<void>;
}

/**
 * Hook to copy text to clipboard and manage the copied state
 * @returns {CopyWithStateReturn} - showCopied state and handleCopy function
 */
export const useCopyWithState = (): CopyWithStateReturn => {
  const [, copy] = useCopyToClipboard();
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    if (showCopied) {
      const timer = setTimeout(() => {
        setShowCopied(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
    return () => {};
  }, [showCopied]);

  const handleCopy = async (content: string) => {
    setShowCopied(true);
    await copy(content);
  };

  return { showCopied, handleCopy };
};
