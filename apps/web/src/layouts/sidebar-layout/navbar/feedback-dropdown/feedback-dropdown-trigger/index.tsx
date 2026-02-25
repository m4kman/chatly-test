import { ThumbsUpIcon } from '@repo/icons/thumbs-up';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { DropdownMenuTrigger } from '@repo/ui/dropdown-menu';

import { useIsTablet } from '@/hooks/media-query';

export const FeedbackDropdownTrigger = () => {
  const isTablet = useIsTablet();

  return (
    <DropdownMenuTrigger
      asChild
      className="ml-1 ring-0 focus-visible:bg-fill-secondary focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:bg-fill-secondary"
    >
      <Button variant="outline" size={isTablet ? 'icon-md' : 'sm'}>
        <ThumbsUpIcon className="size-4 !stroke-[1.3] text-primary" />
        <span
          className={cn('text-label-md text-primary', {
            hidden: !isTablet,
          })}
        >
          Feedback
        </span>
      </Button>
    </DropdownMenuTrigger>
  );
};
