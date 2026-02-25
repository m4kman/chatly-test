import { useEffect } from 'react';
import { useStickToBottom } from 'use-stick-to-bottom';

import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';

export const useImageChatMessagesList = () => {
  const { messages, setMessages } = useImageGenContext();

  const { scrollRef, contentRef, scrollToBottom } = useStickToBottom();

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  return {
    messages,
    setMessages,
    scrollRef,
    contentRef,
  };
};
