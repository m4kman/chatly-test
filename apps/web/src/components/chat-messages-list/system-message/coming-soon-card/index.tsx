'use client';

import type { FC } from 'react';

import type { HandOffType } from '@/types/ai-docs';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import { useComingSoonCard } from './use-coming-soon-card';

interface ComingSoonCardProps {
  type: HandOffType.SHEETS | HandOffType.SLIDES;
}

export const ComingSoonCard: FC<ComingSoonCardProps> = ({ type }) => {
  const { showCard, onClose, title, description, image } = useComingSoonCard({
    type,
  });

  if (!showCard || (!title && !description)) return null;

  return (
    <div className="relative flex w-full gap-4 rounded-3xl border border-secondary bg-surface p-4">
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-secondary bg-surface [&_svg]:size-10">
        <div
          className="size-10 [&_svg]:size-full"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: image }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-[7px]">
        <div className="flex flex-col gap-1">
          <h3 className="text-label-lg font-semibold text-primary">{title}</h3>
          <p className="text-body-sm text-secondary">{description}</p>
        </div>
        <div
          className={cn(
            'inline-flex h-9 w-fit items-center gap-1.5 rounded-xl bg-fill-brand-secondary px-2.5 py-1.5 text-label-md text-brand'
          )}
        >
          Coming Soon!
        </div>
      </div>
      <Button
        variant="icon-secondary"
        shape="pill"
        size="icon-xs"
        onClick={onClose}
        className="absolute -top-2 -right-2"
      >
        <XIcon className="size-2 text-primary" />
      </Button>
    </div>
  );
};
