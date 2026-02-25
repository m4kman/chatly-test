import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { useIsClient } from 'usehooks-ts';
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from '@/components/sidebar';
import { useIsTablet } from '@/hooks/media-query';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';
import { UpgradeContainer } from './upgrade-container';
import { UserProfile } from './user-profile';

export const SidebarFooterWrapper: FC = () => {
  const user = useUserStoreContext((state) => state.user);

  const { isSubscriptionActive, isSubscriptionLoading } =
    useUserSubscriptionInfo();
  const { isSidebarOpen } = useSidebar();
  const isTablet = useIsTablet();
  const isClient = useIsClient();

  return (
    <SidebarFooter className="p-0">
      <SidebarMenu
        className={cn(
          'cursor-default gap-2 border-t border-primary px-1 py-2 transition-all duration-200 ease-linear',
          {
            'p-3': isSidebarOpen,
            'border-none p-0': isSubscriptionActive && !isTablet && isClient,
            'p-0': !user,
          }
        )}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
        }}
      >
        {user && (
          <>
            {!isSubscriptionActive && !isSubscriptionLoading && (
              <SidebarMenuItem>
                <UpgradeContainer />
              </SidebarMenuItem>
            )}
            <SidebarMenuItem>
              <UserProfile />
            </SidebarMenuItem>
          </>
        )}
      </SidebarMenu>
    </SidebarFooter>
  );
};
