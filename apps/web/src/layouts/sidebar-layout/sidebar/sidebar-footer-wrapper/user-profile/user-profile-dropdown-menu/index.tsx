import type { Dispatch, FC, SetStateAction } from 'react';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoutIcon } from '@repo/icons/logout';
import { MemoryIcon } from '@repo/icons/memory-icon';
import { PersonalizeIcon } from '@repo/icons/personalize-icon';
import { PuzzleIcon } from '@repo/icons/puzzle-icon';
import { QuestionCircleIcon } from '@repo/icons/question-circle-icon';
import { ShoppingIcon } from '@repo/icons/shopping-icon';
import { StarIcon } from '@repo/icons/star-icon';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { Badge } from '@repo/ui/badge';
import { Button } from '@repo/ui/button';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@repo/ui/dropdown-menu';
import { WithTooltip } from '@repo/ui/tooltip';
import { computeInitials } from '@repo/utils/avatar';
import { CDN, getCDNUrl } from '@repo/utils/cdn';
import { formatCompactNumber } from '@repo/utils/numbers';
import Link from 'next/link';
import { LinkButton } from '@/components/link-button';
import { SettingsSidebarTabs } from '@/features/settings/settings.constants';
import { ThemeSelector } from './theme-selector';
import { TokenDetailsTooltip } from './token-details-tooltip';
import { useUserProfileDropdown } from './use-user-profile-dropdown';

interface UserProfileDropdownMenuProps {
  setSettingsTab: Dispatch<SetStateAction<SettingsSidebarTabs>>;
}

export const UserProfileDropdownMenu: FC<UserProfileDropdownMenuProps> = ({
  setSettingsTab,
}) => {
  const {
    user,
    setIsOpen,
    logout,
    externalLinks,
    totalCredits,
    subscriptionCredits,
    topupCredits,
    openCreditsModal,
    handleManageSubscription,
    isSubscriptionActive,
  } = useUserProfileDropdown();

  return (
    <DropdownMenuContent
      align="start"
      className="z-50 mb-1 w-[331px] gap-1 p-0 px-2"
    >
      <DropdownMenuItem
        className="flex h-auto w-full flex-col items-center justify-between gap-1.5 px-0 pt-1.5 pb-3 hover:bg-transparent"
        size="sm"
        onClick={() => setIsOpen(true)}
      >
        <div className="flex w-full items-center justify-start gap-2 p-2">
          <Avatar className="size-8 rounded-full">
            <AvatarImage
              src={getCDNUrl(user?.profileImageKey ?? '', {
                cdn: CDN.PROFILE_IMAGE,
              })}
            />
            <AvatarFallback>{computeInitials(user?.name ?? '')}</AvatarFallback>
          </Avatar>
          <div className="flex w-full flex-col">
            <p className="line-clamp-1 text-label-md text-ellipsis text-primary">
              {user?.name}
            </p>
            <p className="line-clamp-1 max-w-full text-label-xs text-tertiary">
              {user?.email}
            </p>
          </div>
        </div>
        <div className="w-full px-2">
          <Button variant="outline" size="sm" shape="rect" className="w-full">
            <span>Settings</span>
          </Button>
        </div>
      </DropdownMenuItem>
      <DropdownMenuSeparator className="my-0" />
      <div className="flex w-full flex-col items-start justify-start gap-3 px-2 py-4">
        {isSubscriptionActive && (
          <div className="flex items-center justify-start gap-1">
            <StarIcon className="size-3.5 stroke-[1.5px] text-primary" />
            <span className="text-label-sm font-semibold text-primary">
              {formatCompactNumber(totalCredits)}
            </span>
            <span className="text-label-xs text-secondary">Credits Left</span>
            <TokenDetailsTooltip
              subscriptionCredits={subscriptionCredits}
              topupCredits={topupCredits}
              totalCredits={totalCredits}
            />
          </div>
        )}
        <div className="flex w-full items-center justify-start gap-2">
          <Button
            variant="secondary"
            size="sm"
            shape="rect"
            className="w-full"
            onClick={openCreditsModal}
          >
            Buy Credits
          </Button>
          <WithTooltip content="Coming soon">
            <div className="flex h-8 w-full items-center justify-center gap-1.5 rounded-xl border border-secondary px-2.5 py-1.5 text-label-md font-medium text-primary">
              Analytics
              <Badge variant="brand-on-surface" size="md">
                Soon
              </Badge>
            </div>
          </WithTooltip>
        </div>
      </div>
      <DropdownMenuSeparator className="my-0" />
      <div className="flex w-full flex-col gap-1 py-2">
        <ThemeSelector />

        <DropdownMenuItem
          className="flex w-full items-center gap-2 [&>svg]:stroke-[1.5]"
          onClick={() => {
            setIsOpen(true);
            setSettingsTab(SettingsSidebarTabs.PERSONALIZATION);
          }}
        >
          <PersonalizeIcon className="text-primary" />
          <span className="text-label-sm font-medium text-primary">
            Personalize
          </span>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex w-full items-center gap-2 [&>svg]:stroke-[1.5]"
          size="md"
          onClick={() => {
            setIsOpen(true);
            setSettingsTab(SettingsSidebarTabs.MEMORY);
          }}
        >
          <MemoryIcon className="text-primary" />
          <span className="text-label-sm font-medium text-primary">Memory</span>
        </DropdownMenuItem>

        <DropdownMenuItem size="md" asChild>
          <Link
            href={ABSOLUTE_ROUTES.SUPPORT}
            className="flex items-center gap-2 [&>svg]:stroke-[1.5]"
          >
            <QuestionCircleIcon className="size-3.5 text-primary" />
            <span className="text-label-sm font-medium text-primary">
              Get Help
            </span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex w-full items-center gap-2 [&>svg]:stroke-[1.5]"
          size="md"
          onClick={handleManageSubscription}
        >
          <ShoppingIcon className="text-primary" />
          <span className="text-label-sm font-medium text-primary">
            Manage subscriptions
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem
          size="md"
          asChild
          className="flex w-full justify-between"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <Link
            href={externalLinks.CHATLY_EXTENSION}
            className="flex w-full items-center justify-between gap-2"
            target="_blank"
          >
            <div className="flex items-center gap-2">
              <PuzzleIcon className="stroke-[1.5]" />
              <span className="text-label-sm font-medium text-primary">
                Download Extension
              </span>
            </div>
            <Badge variant="brand-on-surface" size="md">
              New
            </Badge>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-2 [&>svg]:stroke-[1.5]"
          size="md"
          onClick={logout}
        >
          <LogoutIcon className="size-[18px] text-primary" />
          <span className="text-label-sm font-medium text-primary">
            Log out
          </span>
        </DropdownMenuItem>
      </div>

      <DropdownMenuSeparator className="my-0" />

      <div className="flex w-full items-center justify-center gap-2 py-2">
        <LinkButton
          href={externalLinks.TERMS_OF_USE}
          variant="primary"
          target="_blank"
          size="sm"
          className="w-full py-2"
          onClick={(e) => e.stopPropagation()}
        >
          Terms
        </LinkButton>
        <div className="h-3 w-0 border border-secondary" />
        <LinkButton
          href={externalLinks.PRIVACY_POLICY}
          variant="primary"
          target="_blank"
          size="sm"
          className="w-full py-2"
          onClick={(e) => e.stopPropagation()}
        >
          Privacy
        </LinkButton>
        <div className="h-3 w-0 border border-secondary" />
        <LinkButton
          href={ABSOLUTE_ROUTES.BLOG}
          target="_blank"
          variant="primary"
          size="sm"
          className="w-full py-2"
          onClick={(e) => e.stopPropagation()}
        >
          Blogs
        </LinkButton>
      </div>
    </DropdownMenuContent>
  );
};
