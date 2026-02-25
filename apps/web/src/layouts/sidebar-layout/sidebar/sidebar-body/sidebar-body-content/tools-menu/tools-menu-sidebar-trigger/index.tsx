import type { ComponentPropsWithoutRef, FC } from 'react';

import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { ToolsIcon } from '@repo/icons/tools-icon';
import { cn } from '@repo/ui/cn';
import { DropdownMenuTrigger } from '@repo/ui/dropdown-menu';
import { useSidebar } from '@/components/sidebar';

const TriggerContent: FC = () => {
  const { isSidebarClosed } = useSidebar();

  return (
    <>
      <div className="flex items-center gap-2">
        <ToolsIcon className="size-4 shrink-0 stroke-1 text-primary transition-all duration-200 ease-linear" />
        <p
          className={cn('text-label-md text-nowrap text-primary', {
            hidden: isSidebarClosed,
          })}
        >
          Tools
        </p>
      </div>
      <ChevronRightIcon
        className={cn(
          'hidden size-4 text-primary transition-all duration-200 ease-linear',
          {
            'group-hover/start-new:block group-data-[state=open]:block':
              !isSidebarClosed,
          }
        )}
      />
    </>
  );
};

export const ToolsMenuTriggerButton = ({
  ref,
  ...props
}: ComponentPropsWithoutRef<'button'> & {
  ref?: React.RefObject<HTMLButtonElement | null>;
}) => {
  const className =
    'group/start-new flex w-full items-center justify-between gap-2 rounded-xl border-none px-3 py-2.5 ring-0 data-[state=open]:bg-fill-variant-active hover:bg-fill-variant-hover tablet:h-8 tablet:px-2 tablet:py-1.5';

  return (
    <button
      ref={ref}
      type="button"
      className={className}
      aria-label="Open tools menu"
      {...props}
    >
      <TriggerContent />
    </button>
  );
};

ToolsMenuTriggerButton.displayName = 'ToolsMenuTriggerButton';

export const ToolsMenuSidebarTrigger: FC = () => {
  const className =
    'group/start-new flex w-full items-center justify-between gap-2 rounded-xl border-none px-2 py-1.5 ring-0 data-[state=open]:bg-fill-variant-active hover:bg-fill-variant-hover';

  return (
    <DropdownMenuTrigger className={className}>
      <TriggerContent />
    </DropdownMenuTrigger>
  );
};
