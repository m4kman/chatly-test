import type { FC, ReactNode } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@repo/ui/sheet';
import { ToolsMenuItem } from '../common/new-chat-menu-item';

interface ToolsMenuBottomSheetProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  trigger?: ReactNode;
}
export const ToolsMenuBottomSheet: FC<ToolsMenuBottomSheetProps> = ({
  isOpen,
  setIsOpen,
  trigger,
}) => {
  const startNewMenu = useRemoteConfigStoreContext(
    (state) => state.startNewMenu
  );
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      {trigger}
      <SheetContent
        side="bottom"
        className="h-fit w-full rounded-t-2xl border-none p-0 transition-all duration-150 ease-in-out"
      >
        <SheetHeader className="flex w-full flex-row items-center justify-between border-none p-4 text-left">
          <SheetTitle className="text-body-lg font-medium text-primary">
            Select Tool
          </SheetTitle>
          <SheetCloseButton />
        </SheetHeader>
        <div className="flex w-full flex-col gap-1 px-4">
          {startNewMenu.map((item) => (
            <ToolsMenuItem key={item.title} item={item} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
};
