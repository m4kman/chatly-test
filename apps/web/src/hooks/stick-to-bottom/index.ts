import { useEffect } from 'react';
import { useStickToBottom } from 'use-stick-to-bottom';

export const useStickToBottomWithScrollLock = () => {
  const {
    scrollRef,
    contentRef,
    isAtBottom,
    scrollToBottom,
    stopScroll,
    escapedFromLock,
    isNearBottom,
  } = useStickToBottom();

  useEffect(() => {
    if (isAtBottom && !escapedFromLock) {
      scrollToBottom();
    }
  }, [isAtBottom, scrollToBottom, escapedFromLock]);

  return {
    scrollRef,
    contentRef,
    isAtBottom,
    scrollToBottom,
    stopScroll,
    escapedFromLock,
    isNearBottom,
  };
};
