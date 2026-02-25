'use client';

import type { RefObject } from 'react';
import { ImageChatMessages } from '../image-chat-messages';

import { useImageChatMessagesList } from './use-image-chat-messages-list';

export const ImageChatMessagesList = () => {
  const { messages, contentRef, scrollRef } = useImageChatMessagesList();

  return (
    <div
      ref={scrollRef}
      className="scrollbar-minimal chat-area-padding flex size-full flex-col items-center overflow-auto"
    >
      <ImageChatMessages
        ref={contentRef as RefObject<HTMLDivElement | null>}
        messages={messages}
      />
    </div>
  );
};
