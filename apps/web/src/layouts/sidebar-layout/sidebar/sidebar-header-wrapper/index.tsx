import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { CollapseWideIcon } from '@repo/icons/collapse-wide-icon';
import { LogoIcon } from '@repo/icons/logo';
import { cn } from '@repo/ui/cn';
import { useRouter } from 'next/navigation';

import { useState } from 'react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/sidebar';

export const SidebarHeaderWrapper: FC = () => {
  const {
    state: sidebarState,
    isSidebarOpen,
    setOpenMobile,
    toggleSidebar,
  } = useSidebar();
  const [showCollapseButton, setShowCollapseButton] = useState(false);
  const router = useRouter();

  return (
    <SidebarHeader
      className={cn(
        'flex w-full cursor-default flex-row items-center justify-between p-0',
        {
          'w-fit': sidebarState === 'collapsed',
          'w-full': setOpenMobile,
        }
      )}
    >
      <SidebarMenu>
        <SidebarMenuItem className="flex w-full items-center justify-between p-2">
          <SidebarMenuButton
            className={cn('size-8 justify-start p-0 active:bg-transparent', {
              'justify-start': isSidebarOpen,
              'p-0': showCollapseButton && !isSidebarOpen,
            })}
            onMouseEnter={() => setShowCollapseButton(true)}
            onMouseLeave={() => setShowCollapseButton(false)}
          >
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus */}
            <div
              className={cn('p-[5px]', {
                'z-10 flex shrink-0 cursor-e-resize items-center justify-center rounded-xl hover:bg-fill-secondary [&>svg]:stroke-[1.2px]':
                  showCollapseButton && !isSidebarOpen,
              })}
              role="button"
              aria-label="Toggle Sidebar"
              onClick={() => {
                if (showCollapseButton && !isSidebarOpen) {
                  toggleSidebar();
                } else {
                  router.push(ABSOLUTE_ROUTES.ROOT);
                }
              }}
            >
              {showCollapseButton && !isSidebarOpen && (
                <CollapseWideIcon className="size-[22px] shrink-0" />
              )}
              {!(showCollapseButton && !isSidebarOpen) && (
                <LogoIcon className="size-[22px] shrink-0" />
              )}
            </div>
          </SidebarMenuButton>
          {isSidebarOpen && <SidebarTrigger />}
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
};
