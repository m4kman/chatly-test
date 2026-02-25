import type { Dispatch, FC, SetStateAction } from 'react';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@repo/ui/dropdown-menu';

import { ToolsMenuItem } from '../common/tools-menu-item';
import { ToolsMenuSidebarTrigger } from '../tools-menu-sidebar-trigger';

interface ToolsMenuDropdownProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  trigger?: React.ReactNode;
}

export const ToolsMenuDropdown: FC<ToolsMenuDropdownProps> = ({
  isOpen,
  setIsOpen,
  trigger,
}) => {
  const startNewMenu = useRemoteConfigStoreContext(
    (state) => state.startNewMenu
  );

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  return (
    <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen} modal={false}>
        {trigger ?? <ToolsMenuSidebarTrigger />}

        <DropdownMenuContent
          className="w-[318px] space-y-0.5 rounded-2xl border border-primary bg-surface-variant p-2 shadow-sm"
          side="left"
          align="start"
        >
          {startNewMenu.map((item) => (
            <DropdownMenuItem key={item.title} className="h-auto p-0">
              <ToolsMenuItem item={item} />
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
