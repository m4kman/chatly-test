'use client';

import { ImagesDropIcon } from '@repo/icons/images-drop-icon';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { motion } from 'motion/react';

import Link from 'next/link';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';
import { ImageChatMessagesList } from '../image-chat-messages-list';
import { useImageChatView } from './use-image-chat-view';

export const ImageChatView = () => {
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );

  const { handleDrop, handleDragOver, isDraggingOver } = useImageChatView();

  return (
    <div
      className="relative flex size-full flex-col items-center overflow-y-hidden"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {isDraggingOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-50 mx-auto my-8 max-w-[768px] rounded-xl border border-dashed border-brand bg-surface-variant/90 bg-[linear-gradient(0deg,rgb(var(--bg-fill-brand-secondary-disabled))_0%,rgb(var(--bg-fill-brand-secondary-disabled))_100%)] shadow-md"
        >
          <div className="flex size-full flex-col items-center justify-center gap-1">
            <ImagesDropIcon />
            <p className="text-label-md font-medium text-primary">
              Add anything
            </p>
            <p className="text-label-md text-tertiary">
              Drop any file here to add it to the conversation
            </p>
          </div>
        </motion.div>
      )}
      <motion.div
        layout
        className="size-full overflow-y-auto transition-all duration-300 tablet:max-w-3xl"
      >
        <ImageChatMessagesList />
      </motion.div>
      <div className="flex w-full flex-col items-center gap-2 px-3 pb-2 tablet:max-w-3xl">
        <ImageGenPromptBox />
        <div className="flex text-label-sm text-secondary">
          <p>Design and edit through chat.</p>&nbsp;
          <Link
            target="_blank"
            href={externalLinks.IMAGE_GENERATION_USE_CASES}
            className="underline"
          >
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
};
