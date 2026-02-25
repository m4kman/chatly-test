'use client';

import type { DialogProps } from '@radix-ui/react-dialog';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  HTMLAttributes,
} from 'react';
import { SearchIcon } from '@repo/icons/search';
import { cn } from '@repo/ui/cn';
import { Dialog, DialogContent } from '@repo/ui/dialog';
import { Command as CommandPrimitive } from 'cmdk';

const Command = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive> | null>;
}) => (
  <CommandPrimitive
    ref={ref}
    className={cn(
      'bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md',
      className
    )}
    {...props}
  />
);
Command.displayName = CommandPrimitive.displayName;

const CommandDialog = ({ children, ...props }: DialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 shadow-lg">
        <Command className="[&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-tertiary **:[[cmdk-group]]:px-2 **:[[cmdk-input]]:h-12 **:[[cmdk-item]]:px-2 **:[[cmdk-item]]:py-3">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};

const CommandInput = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Input> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.Input> | null>;
}) => (
  <div
    className="group flex items-center rounded-[14px] border-[1.5px] border-secondary px-3 hover:border-secondary-hover focus:ring-0 has-[[cmdk-input]:focus]:border-brand"
    cmdk-input-wrapper=""
  >
    <SearchIcon className="mr-2 size-[18px] shrink-0 text-secondary opacity-50" />
    <CommandPrimitive.Input
      ref={ref}
      className={cn(
        'flex h-9 w-full items-center border-none bg-transparent px-1 pt-3.5 pb-3 text-body-sm outline-hidden placeholder:text-tertiary group-hover:placeholder:placeholder-primary focus:ring-0 active:ring-0 active:outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  </div>
);

CommandInput.displayName = CommandPrimitive.Input.displayName;

const CommandList = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.List> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.List> | null>;
}) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn('overflow-x-hidden overflow-y-auto', className)}
    {...props}
  />
);

CommandList.displayName = CommandPrimitive.List.displayName;

const CommandEmpty = ({
  ref,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Empty> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.Empty> | null>;
}) => (
  <CommandPrimitive.Empty
    ref={ref}
    className="text-center text-label-sm text-tertiary"
    {...props}
  />
);

CommandEmpty.displayName = CommandPrimitive.Empty.displayName;

const CommandGroup = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Group> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.Group> | null>;
}) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      '**:[[cmdk-group-heading]]:p-2 **:[[cmdk-group-heading]]:text-label-md **:[[cmdk-group-heading]]:font-normal **:[[cmdk-group-heading]]:text-tertiary',
      className
    )}
    {...props}
  />
);

CommandGroup.displayName = CommandPrimitive.Group.displayName;

const CommandSeparator = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Separator> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.Separator> | null>;
}) => (
  <CommandPrimitive.Separator
    ref={ref}
    className={cn('bg-border -mx-1 h-px', className)}
    {...props}
  />
);
CommandSeparator.displayName = CommandPrimitive.Separator.displayName;

const CommandItem = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Item> & {
  ref?: React.RefObject<ComponentRef<typeof CommandPrimitive.Item> | null>;
}) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      "data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      className
    )}
    {...props}
  />
);

CommandItem.displayName = CommandPrimitive.Item.displayName;

const CommandShortcut = ({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn('ml-auto text-xs tracking-widest text-tertiary', className)}
      {...props}
    />
  );
};
CommandShortcut.displayName = 'CommandShortcut';

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
