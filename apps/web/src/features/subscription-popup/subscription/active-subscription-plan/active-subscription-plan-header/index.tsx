import type { FC } from 'react';
import type { UseActiveSubscriptionPlanReturn } from '../use-active-subscription-plan.types';
import { DialogName } from '@repo/constants/dialogs';
import { IMAGINE_ROUTES } from '@repo/constants/routes';

import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { ImagineColoredIcon } from '@repo/icons/imagine-colored-icon';

import { InfoIcon } from '@repo/icons/info';
import { LogoIcon } from '@repo/icons/logo';
import { useDialogStore } from '@repo/stores/dialog-store';
import {
  CurrentStatus,
  RevenueCatSubscriptionPlatform,
} from '@repo/types/subscription';
import { Button } from '@repo/ui/button';
import { formatCompactNumber } from '@repo/utils/numbers';
import Link from 'next/link';
import { useMemo } from 'react';
import { SubscriptionCancel } from '@/features/subscription/subscription-cancel';
import { BillingAndInvoiceCTA } from './billing-and-invoice-cta';
import { SubscriptionStatus } from './subscription-status';

interface ActiveSubscriptionPlanHeaderProps {
  activePlanData: UseActiveSubscriptionPlanReturn;
  shouldShowCancelButton: boolean;
  handleCancelSubscription: () => void;
}

export const ActiveSubscriptionPlanHeader: FC<
  ActiveSubscriptionPlanHeaderProps
> = ({ activePlanData, shouldShowCancelButton, handleCancelSubscription }) => {
  const openDialog = useDialogStore((state) => state.openDialog);
  const activeSubscriptionBullets = useMemo(() => {
    const common = [
      {
        label: 'Subscription Credits:',
        hasNumber: true,
        value: activePlanData.subscriptionCredits,
      },
      {
        label: 'Top Up Credits:',
        hasNumber: true,
        value: activePlanData.topupCredits,
      },
      {
        label: 'Total Members:',
        hasNumber: true,
        value: activePlanData.seats,
      },
    ];
    if (activePlanData.isFailed) {
      return [
        ...common,
        {
          label: 'Expiring on:',
          value: activePlanData.expiresIn,
        },
      ];
    }
    if (activePlanData.isPendingPlanChange) {
      return [
        ...common,
        {
          label: 'Renewal data:',
          value: activePlanData.renewalDate,
        },
        {
          label: 'Renewal plan:',
          value: ` ${activePlanData.pendingPlanName} (${
            activePlanData.currentStatus === CurrentStatus.PENDING_UPGRADE
              ? 'Upgrade'
              : 'Downgrade'
          })`,
        },
      ];
    }
    if (activePlanData.isCancelled) {
      return [
        ...common,
        {
          label: 'Expiring on:',
          value: activePlanData.expiresIn,
        },
      ];
    }

    return [
      ...common,
      {
        label: 'Renewal date:',
        value: activePlanData.renewalDate,
      },
    ];
  }, [activePlanData]);

  return (
    <div className="flex flex-col items-start gap-4 tablet:w-full">
      <div className="flex w-full flex-col flex-wrap gap-4 tablet:flex-row tablet:justify-between">
        <div className="flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:justify-between">
          <LogoIcon className="size-8 text-primary" />
          <div className="flex gap-4">
            <p className="text-body-md font-semibold text-primary capitalize">
              {activePlanData.hasExistingRevenueCatSubscription
                ? activePlanData.activePlanName
                : `${activePlanData.activePlanName} ${activePlanData.billingInterval}`}
            </p>
            <SubscriptionStatus
              isFailed={activePlanData.isFailed}
              isActive={activePlanData.isActive}
              isPastDue={activePlanData.isPastDue}
              isCancelled={activePlanData.isCancelled}
            />
          </div>
        </div>
        {!activePlanData.hasExistingRevenueCatSubscription && (
          <div className="flex items-center gap-2">
            <BillingAndInvoiceCTA>
              {activePlanData.isFailed || activePlanData.isPastDue ? (
                <span>Pay Invoice</span>
              ) : (
                <span>Manage Billing</span>
              )}
            </BillingAndInvoiceCTA>
            <Button
              variant="primary"
              size="sm"
              onClick={() => openDialog(DialogName.BUY_CREDITS_MODAL)}
            >
              Buy Credits
            </Button>
          </div>
        )}
      </div>
      <div className="flex w-full flex-col gap-4">
        <ul className="ul group ml-3 flex list-outside list-disc flex-col pl-3 text-body-sm text-secondary">
          <li>
            <span className="text-secondary">Price: &nbsp;</span>
            <span className="text-primary">
              ${activePlanData.currentlySubscribedPlan?.price}
            </span>
          </li>
          {activeSubscriptionBullets.map((bullet) => (
            <li key={bullet.label}>
              <span className="text-secondary">{bullet.label} &nbsp;</span>
              <span className="text-primary capitalize">
                {'hasNumber' in bullet && bullet.hasNumber
                  ? formatCompactNumber(bullet.value ?? 0)
                  : bullet.value}
              </span>
            </li>
          ))}
        </ul>
        <Link
          href={IMAGINE_ROUTES.ROOT}
          target="_blank"
          className="flex shrink-0 items-center gap-2 rounded-3xl bg-fill-brand-secondary p-3 text-wrap"
        >
          <ImagineColoredIcon className="size-4 shrink-0" />
          <span className="text-label-sm text-wrap text-brand">
            Imagine included for creative-first workflows. Use the same credits
            and teams, across both platforms
          </span>
          <ArrowUpRightIcon className="shrink-0 text-brand" />
        </Link>
        {shouldShowCancelButton && (
          <SubscriptionCancel
            activePlanData={activePlanData}
            handleCancelSubscription={handleCancelSubscription}
          />
        )}
        {activePlanData.hasExistingRevenueCatSubscription && (
          <div className="flex w-full items-center gap-2 rounded-[10px] border border-warning bg-surface-warning px-3 py-2 text-warning">
            <InfoIcon className="size-4" />
            <div className="text-body-sm">
              This plan was bought on{' '}
              <span className="font-medium">
                {activePlanData.revenueCatSubscriptionPlatfrom ===
                RevenueCatSubscriptionPlatform.PLAY_STORE
                  ? 'Android'
                  : 'iOS'}
                .
              </span>{' '}
              To manage or change it, visit the same platform.
            </div>
          </div>
        )}
        {activePlanData.isFailed && (
          <div className="flex w-full items-center gap-2 rounded-[10px] border border-warning bg-surface-warning px-3 py-2 text-warning">
            <InfoIcon className="size-4" />
            <div className="text-body-sm">Your payment is pending.</div>
          </div>
        )}
      </div>
    </div>
  );
};
