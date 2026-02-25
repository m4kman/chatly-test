import type { FC } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';
import { computeInitials } from '@repo/utils/avatar';
import { CDN, getCDNUrl } from '@repo/utils/cdn';

import { Spinner } from '@/components/spinner';
import { ActiveSubscriptionPlan } from '@/features/subscription-popup/subscription/active-subscription-plan';
import { useActiveSubscriptionPlan } from '@/features/subscription-popup/subscription/active-subscription-plan/use-active-subscription-plan';
import { useSubscription } from '@/features/subscription-popup/subscription/use-subscription';
import { useForgetPassword } from '@/hooks/auth/password';
import { useLogout } from '@/hooks/auth/use-logout';
import { useUserStoreContext } from '@/stores/user-store';

import { SettingsHeader } from '../settings-header';
import { TermsAndConditions } from '../terms-and-conditions';

export const AccountSettings: FC = () => {
  const user = useUserStoreContext((state) => state.user);
  const activePlanData = useActiveSubscriptionPlan();
  const { mutate: forgetPassword, isPending } = useForgetPassword();
  const logout = useLogout();
  const { handleCancelSubscription, shouldShowCancelButton } =
    useSubscription();

  return (
    <div className="flex w-full flex-col gap-6 pr-6 pl-5">
      <SettingsHeader.Root>
        <SettingsHeader.Content>
          <SettingsHeader.Title>Account</SettingsHeader.Title>
          <SettingsHeader.Description>
            Manage your personal profile and subscription preferences.
          </SettingsHeader.Description>
        </SettingsHeader.Content>
        <SettingsHeader.CloseButton />
      </SettingsHeader.Root>
      <div className="flex w-full flex-col items-start justify-between gap-3 rounded-[20px] border border-primary py-4 pr-5 pl-4 tablet:flex-row tablet:items-center tablet:gap-0">
        <div className="flex size-full items-center justify-start gap-2">
          <Avatar className="size-11 rounded-full">
            <AvatarImage
              src={getCDNUrl(user?.profileImageKey ?? '', {
                cdn: CDN.PROFILE_IMAGE,
              })}
            />
            <AvatarFallback>{computeInitials(user?.name ?? '')}</AvatarFallback>
          </Avatar>
          <div className="flex w-full flex-col gap-1">
            <span className="text-label-lg font-medium text-primary capitalize">
              {user?.name}
            </span>
            <span className="text-label-md text-tertiary">{user?.email}</span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          shape="pill"
          onClick={logout}
          className="w-full whitespace-nowrap tablet:w-fit"
        >
          Log out
        </Button>
      </div>
      <ActiveSubscriptionPlan
        activePlanData={activePlanData}
        className="w-full!"
        shouldShowCancelButton={
          shouldShowCancelButton && !activePlanData.isCancelled
        }
        handleCancelSubscription={handleCancelSubscription}
      />
      {user?.isPassword && (
        <div className="flex w-full items-center justify-between gap-1.5">
          <div className="flex flex-col gap-1">
            <p className="text-label-md font-medium text-primary">Password</p>
            <p className="text-label-sm text-tertiary">
              Set a permanent password to login into your account
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            shape="pill"
            onClick={() => forgetPassword()}
            disabled={isPending}
            className="w-37.5 whitespace-nowrap"
          >
            {!isPending ? 'Change Password' : <Spinner />}
          </Button>
        </div>
      )}
      <TermsAndConditions />
    </div>
  );
};
