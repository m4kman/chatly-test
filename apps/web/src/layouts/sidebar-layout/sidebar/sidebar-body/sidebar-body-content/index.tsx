import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { SearchIcon } from '@repo/icons/search';
import { StartNewIcon } from '@repo/icons/start-new-icon';
import { cn } from '@repo/ui/cn';
import Link from 'next/link';
import { SidebarMenu, SidebarMenuItem } from '@/components/sidebar';

import { HistorySection } from './history-section';
import { ToolsMenu } from './tools-menu';
import { useSidebarBodyContent } from './use-sidebar-body-content';

export const SidebarBodyContent: FC = () => {
  const {
    isSidebarClosed,
    user,
    pathname,
    isClient,
    metaKeyIcon,
    triggerIdChange,
  } = useSidebarBodyContent();

  if (!isClient) return null;

  return (
    <SidebarMenu
      className={cn(
        'cursor-default px-0 transition-all duration-200 ease-linear',
        {
          'w-fit items-start justify-center': isSidebarClosed,
        }
      )}
    >
      <div className="sticky top-0 left-0 z-10 flex w-full flex-col gap-1 bg-primary py-2">
        <Link href={ABSOLUTE_ROUTES.CHAT} prefetch onClick={triggerIdChange}>
          <SidebarMenuItem className="group/new-chat flex h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 transition-all duration-200 ease-linear hover:bg-fill-variant-hover tablet:h-8 tablet:px-2 tablet:py-1.5">
            <div className="flex items-center gap-2">
              <StartNewIcon className="size-4 shrink-0 stroke-[1.3px] text-primary transition-all duration-200 ease-linear" />
              <p
                className={cn('text-label-md text-nowrap text-primary', {
                  hidden: isSidebarClosed,
                })}
              >
                New Chat
              </p>
            </div>
            {!isSidebarClosed && (
              <div className="hidden items-center group-hover/new-chat:flex">
                <p className="text-label-sm text-tertiary">{metaKeyIcon}</p>
                <p className="text-label-sm text-tertiary">⇧</p>
                <p className="text-label-sm text-tertiary">O</p>
              </div>
            )}
          </SidebarMenuItem>
        </Link>

        {user && (
          <Link href={ABSOLUTE_ROUTES.HISTORY_PAGE} prefetch>
            <SidebarMenuItem
              className={cn(
                'group/search-chats flex h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 transition-all duration-200 ease-linear hover:bg-fill-variant-hover tablet:h-8 tablet:px-2 tablet:py-1.5',
                {
                  'bg-fill-variant-active':
                    pathname === ABSOLUTE_ROUTES.HISTORY_PAGE,
                }
              )}
            >
              <div className="flex items-center gap-2">
                <SearchIcon className="size-4 shrink-0 stroke-[1.3px] text-primary transition-all duration-200 ease-linear" />
                <p
                  className={cn('text-label-md text-nowrap text-primary', {
                    hidden: isSidebarClosed,
                  })}
                >
                  Search Chats
                </p>
              </div>
              {!isSidebarClosed && (
                <div className="hidden items-center group-hover/search-chats:flex">
                  <p className="text-label-sm text-tertiary">{metaKeyIcon}</p>
                  <p className="text-label-sm text-tertiary">K</p>
                </div>
              )}
            </SidebarMenuItem>
          </Link>
        )}
        <SidebarMenuItem
          className={cn('w-full justify-center', {
            'w-fit': isSidebarClosed,
          })}
        >
          <ToolsMenu />
        </SidebarMenuItem>
      </div>
      <HistorySection />
    </SidebarMenu>
  );
};
