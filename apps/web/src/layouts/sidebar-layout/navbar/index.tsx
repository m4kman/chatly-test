import type { FC } from 'react';

import { MenuIcon } from '@repo/icons/menu';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { NavbarLayout } from '@/components/navbar-layout';
import { SourcesPanel } from '@/features/chat/sources-panel';
import { ImpersonateUser } from '@/features/impersonate-user';
import { SwitchTeamDropdown } from '@/features/teams/switch-team';

import { GlobalBanner } from '@/layouts/root-layout/global-banner';
import { Sidebar } from '../sidebar';
import { UserProfile } from '../sidebar/sidebar-footer-wrapper/user-profile';
import { FeedbackDropdown } from './feedback-dropdown';
import { LoginButton } from './login-button';
import { useNavbar } from './use-navbar';

export const Navbar: FC = () => {
  const {
    handleCollapseSidebar,
    user,
    isBannerVisible,
    isMobileBannerVisible,
    isSourcesPanelOpen,
    shouldShowUserProfile,
    shouldShowFeedbackDropdown,
  } = useNavbar();

  return (
    <NavbarLayout.Root
      className={cn('h-(--navbar-height) gap-6 bg-primary px-4 tablet:px-5', {
        'top-(--banner-height)': isMobileBannerVisible && !isBannerVisible,
        'top-(--global-banner-height-mobile) tablet:top-(--global-banner-height-tablet) laptop:top-(--global-banner-height)':
          isBannerVisible,
      })}
    >
      <NavbarLayout.Start className="z-50">
        <NavbarLayout.Item>
          <Sidebar />
          <Button
            variant="ghost"
            size="lg"
            className="flex h-9 rounded-[10px] p-[11px] desktop-sm:hidden"
            onClick={handleCollapseSidebar}
          >
            <div className="[&>svg]:size-5">
              <MenuIcon className="text-secondary" />
            </div>
          </Button>
        </NavbarLayout.Item>

        <NavbarLayout.Item>
          <GlobalBanner />
        </NavbarLayout.Item>
      </NavbarLayout.Start>

      <NavbarLayout.End>
        <NavbarLayout.Item>
          {user && <ImpersonateUser />}
          {!user && <LoginButton />}
          {user && <SwitchTeamDropdown />}
          {shouldShowFeedbackDropdown && <FeedbackDropdown />}
          {shouldShowUserProfile && <UserProfile isNavbar />}
        </NavbarLayout.Item>
        <NavbarLayout.Item
          className={cn({
            'desktop-sm:w-(--sources-panel-width)': isSourcesPanelOpen,
          })}
        >
          <SourcesPanel />
        </NavbarLayout.Item>
      </NavbarLayout.End>
    </NavbarLayout.Root>
  );
};
