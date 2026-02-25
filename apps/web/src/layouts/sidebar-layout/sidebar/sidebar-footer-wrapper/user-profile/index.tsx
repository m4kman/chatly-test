'use client';

import type { FC } from 'react';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { buttonVariants } from '@repo/ui/button/';
import { cn } from '@repo/ui/cn';
import { DropdownMenu, DropdownMenuTrigger } from '@repo/ui/dropdown-menu';
import { computeInitials } from '@repo/utils/avatar';

import { CDN, getCDNUrl } from '@repo/utils/cdn';
import { formatCompactNumber } from '@repo/utils/numbers';
import { SidebarMenuButton } from '@/components/sidebar';
import { Settings } from '@/features/settings';
import { useUserProfile } from './use-user-profile';
import { UserProfileDropdownMenu } from './user-profile-dropdown-menu';

interface UserProfileProps {
  isNavbar?: boolean;
}

export const UserProfile: FC<UserProfileProps> = ({ isNavbar = false }) => {
  const {
    user,
    isOpen,
    credits,
    setIsOpen,
    isSidebarOpen,
    sidebarState,
    openMobile,
    settingsTab,
    setSettingsTab,
    isSubscriptionActive,
  } = useUserProfile();

  return (
    <>
      <Settings
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        settingsTab={settingsTab}
      />

      <div
        className={cn(
          'hidden w-full flex-row items-center transition-all duration-200 ease-linear tablet:flex',
          {
            'rounded-full p-1 hover:bg-fill-variant-hover':
              !isSidebarOpen || isNavbar,
            'ml-1 flex': isNavbar,
          }
        )}
      >
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              'group/user-profile data-[state=open]/user-profile:bg-fill-variant-active h-12 w-full bg-transparent ring-0 hover:ring-0 focus-visible:ring-0 active:ring-0 data-[state=open]:ring-0',
              {
                'hover:bg-fill-variant-hover': isSidebarOpen,
              }
            )}
            asChild
          >
            <SidebarMenuButton
              className={cn(
                'flex h-12 w-full items-center justify-between gap-1 rounded-2xl px-2.5 py-2 transition-all duration-200 ease-linear',
                {
                  'size-8 justify-start bg-inherit p-0 ring-0 hover:bg-inherit':
                    sidebarState === 'collapsed',
                  'w-[231px]': openMobile,
                  'size-8 rounded-full p-0': isNavbar || !isSidebarOpen,
                }
              )}
            >
              <div
                className={cn(
                  'flex size-full max-w-[210px] items-center justify-start gap-2 transition-all duration-200 ease-linear',
                  {
                    'w-fit': isNavbar || !isSidebarOpen,
                  }
                )}
              >
                <div className="relative">
                  <Avatar className="size-8 rounded-full transition-all duration-200 ease-linear">
                    <AvatarImage
                      src={getCDNUrl(user?.profileImageKey ?? '', {
                        cdn: CDN.PROFILE_IMAGE,
                      })}
                    />
                    <AvatarFallback>
                      {computeInitials(user?.name ?? '')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                {!isNavbar && (
                  <div
                    className={cn(
                      'flex w-full max-w-[140px] flex-col overflow-hidden opacity-100 transition-all duration-200 ease-linear',
                      {
                        'opacity-0': !isSidebarOpen,
                        hidden: isNavbar,
                      }
                    )}
                  >
                    <span className="w-full truncate text-label-md font-normal whitespace-nowrap text-primary capitalize">
                      {user?.name}
                    </span>
                    {isSubscriptionActive && (
                      <div className="flex items-center gap-1">
                        <span className="text-label-xs text-tertiary">
                          Premium
                        </span>
                        {!!credits && (
                          <>
                            <div className="size-1 rounded-full bg-fill-inverse-disabled" />
                            <span className="text-label-xs text-nowrap text-tertiary">
                              {formatCompactNumber(credits)} credits
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {!isNavbar && (
                <div
                  className={cn(
                    buttonVariants({
                      variant: 'icon-ghost-tertiary',
                      size: 'icon-sm',
                    })
                  )}
                >
                  <MoreHorizontalIcon
                    className={cn(
                      'm-0 size-5 flex-1 shrink-0 stroke-2 p-0 text-primary transition-all duration-200 ease-linear',
                      {
                        hidden: !isSidebarOpen,
                      }
                    )}
                  />
                </div>
              )}
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <UserProfileDropdownMenu setSettingsTab={setSettingsTab} />
        </DropdownMenu>
      </div>
    </>
  );
};
