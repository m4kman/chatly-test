import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useEffect } from 'react';
import { useStickToBottom } from 'use-stick-to-bottom';

import { useChatContext } from '@/contexts/chat-context';

export const useHeroChatSection = () => {
  const {
    loading: generatingResponse,
    triggerIdChange,
    error,
    regenerateMessage,
  } = useChatContext();

  const { setToken } = useCaptchaStore();

  const onBackClick = () => {
    setToken('');
    triggerIdChange();
  };

  const {
    contentRef,
    isAtBottom,
    scrollToBottom,
    stopScroll,
    escapedFromLock,
    scrollRef,
  } = useStickToBottom();

  useEffect(() => {
    if (isAtBottom && !escapedFromLock) {
      scrollToBottom();
    }
  }, [isAtBottom, scrollToBottom, escapedFromLock]);

  return {
    contentRef,
    stopScroll,
    escapedFromLock,
    scrollRef,
    onBackClick,
    generatingResponse,
    error,
    regenerateMessage,
  };
};
