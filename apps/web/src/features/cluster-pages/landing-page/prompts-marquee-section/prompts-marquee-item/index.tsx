'use client';

import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';

import { usePromptMarqueeItem } from './use-prompt-marquee-item';

interface PromptsMarqueeItemProps {
  prompt: string;
  title: string;
}

export const PromptsMarqueeItem: FC<PromptsMarqueeItemProps> = ({
  prompt,
  title,
}) => {
  const { handleSendMessage } = usePromptMarqueeItem();
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="ml-3 flex cursor-pointer items-center justify-center gap-3 rounded-2xl bg-fill px-6 py-4"
      onClick={() => handleSendMessage(prompt)}
    >
      <p className="line-clamp-2 w-[253px] overflow-hidden text-body-md font-medium text-ellipsis text-primary">
        {title}
      </p>
      <ArrowUpRightIcon className="size-[18px] text-primary" />
    </div>
  );
};
