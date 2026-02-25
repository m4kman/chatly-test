import { PlusIcon } from '@repo/icons/plus';

import { Button } from '@repo/ui/button';
import { SplitButton } from '@repo/ui/split-button';
import Link from 'next/link';
import { ToolsMenuBottomSheet } from '@/layouts/sidebar-layout/sidebar/sidebar-body/sidebar-body-content/tools-menu/tools-menu-bottom-sheet';

import { ToolsMenuDropdown } from '@/layouts/sidebar-layout/sidebar/sidebar-body/sidebar-body-content/tools-menu/tools-menu-dropdown';
import { HistoryHeaderTrigger } from './history-header-trigger';
import { useHistoryHeader } from './use-history-header';

export const HistoryHeader = () => {
  const { isOpen, setIsOpen, isDesktopSmall } = useHistoryHeader();

  return (
    <div className="flex items-center gap-x-6 pb-4 tablet:pb-6">
      <h1 className="flex-1 text-heading-lg text-primary">My Chats</h1>
      <SplitButton
        startSlot={
          <Button asChild size="sm" shape="rect" className="rounded-r-none">
            <Link href="/chat" target="_blank">
              <PlusIcon />
              Create new
            </Link>
          </Button>
        }
        endSlot={
          <div>
            <ToolsMenuDropdown
              isOpen={isOpen && isDesktopSmall}
              trigger={<HistoryHeaderTrigger />}
              setIsOpen={setIsOpen}
            />
            <ToolsMenuBottomSheet
              isOpen={isOpen && !isDesktopSmall}
              setIsOpen={setIsOpen}
            />
          </div>
        }
      />
    </div>
  );
};
