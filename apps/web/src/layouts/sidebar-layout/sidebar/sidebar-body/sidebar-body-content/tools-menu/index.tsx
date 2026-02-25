import type { FC } from 'react';
import { SheetTrigger } from '@repo/ui/sheet';

import { useState } from 'react';
import { useIsDesktopSmall } from '@/hooks/media-query';

import { ToolsMenuBottomSheet } from './tools-menu-bottom-sheet';
import { ToolsMenuDropdown } from './tools-menu-dropdown';
import { ToolsMenuTriggerButton } from './tools-menu-sidebar-trigger';

export const ToolsMenu: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktopSmall = useIsDesktopSmall();

  if (isDesktopSmall) {
    return <ToolsMenuDropdown isOpen={isOpen} setIsOpen={setIsOpen} />;
  }

  return (
    <ToolsMenuBottomSheet
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      trigger={
        <SheetTrigger asChild>
          <ToolsMenuTriggerButton />
        </SheetTrigger>
      }
    />
  );
};
