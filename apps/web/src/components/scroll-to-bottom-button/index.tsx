import type { FC } from 'react';
import { ArrowUpIcon } from '@repo/icons/arrow-up';
import { Button } from '@repo/ui/button';

interface ScrollToBottomButtonProps {
  scrollToBottom: () => void;
}

export const ScrollToBottomButton: FC<ScrollToBottomButtonProps> = ({
  scrollToBottom,
}) => {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="sticky bottom-2 left-1/2 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-secondary bg-fill-secondary hover:bg-fill-secondary-hover"
      onClick={() => scrollToBottom()}
    >
      <ArrowUpIcon className="rotate-180" />
    </Button>
  );
};
