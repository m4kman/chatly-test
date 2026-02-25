import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { useOrganizationContext } from '@/contexts/organization-context';
import { useGetOrganizationCredits } from '@/hooks/organization/use-get-organization-credits';
import {
  useCalculateProration,
  useChangePlanTo,
  useSwitchPlanImmediately,
} from '@/hooks/payment/subscription';

import { useUserStoreContext } from '@/stores/user-store';
import { SWITCH_OPTIONS, SWITCH_TABS } from './upgrade-plan-modal.utils';

interface UseSwitchPlanModalParams {
  changeToPlan: SubscriptionPlanItemType;
}

export const useSwitchPlanModal = ({
  changeToPlan,
}: UseSwitchPlanModalParams) => {
  const router = useRouter();
  const { selectedOrganization } = useOrganizationContext();
  const currentSubscription = useUserStoreContext(
    (state) => state.subscription
  );

  const searchParams = useSearchParams();
  const { refetch: refetchCredits } = useGetOrganizationCredits();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentTab, setCurrentTab] = useState<string>(SWITCH_TABS.OPTIONS);

  const [errorMutate, setErrorMutate] = useState<string>(
    SWITCH_TABS[SWITCH_OPTIONS.LATER]
  );

  const {
    data: prorationResponse,
    isLoading: isProrationLoading,
    isError: isProrationError,
  } = useCalculateProration({
    priceId: changeToPlan.stripePriceId,
    orgId: selectedOrganization?.id ?? '',
  });

  const [selectedTimeFrame, setSelectedTimeFrame] = useState<string>(
    prorationResponse?.result && prorationResponse.result < 0
      ? SWITCH_OPTIONS.LATER
      : SWITCH_OPTIONS.IMMEDIATE
  );

  const { mutateAsync: changePlanTo, isPending: isChangingPlan } =
    useChangePlanTo();

  const {
    mutateAsync: switchPlanImmediately,
    isPending: isSwitchPlanImmediately,
  } = useSwitchPlanImmediately();

  const tryAgainHandler = async () => {
    if (errorMutate === SWITCH_TABS[SWITCH_OPTIONS.LATER]) {
      try {
        await changePlanTo({
          priceId: changeToPlan.stripePriceId,
          orgId: selectedOrganization?.id ?? '',
        });
        setCurrentTab(SWITCH_TABS.SUCCESS);
      } catch {
        setCurrentTab(SWITCH_TABS.ERROR);
      }
    } else {
      try {
        await switchPlanImmediately({
          priceId: changeToPlan.stripePriceId,
          orgId: selectedOrganization?.id ?? '',
        });
        setCurrentTab(SWITCH_TABS.SUCCESS);
      } catch {
        setCurrentTab(SWITCH_TABS.ERROR);
      }
    }
  };

  const onOpenChangeHandler = async (argIsOpen: boolean) => {
    if (!argIsOpen) {
      let redirectTo =
        searchParams.get(SEARCH_PARAM_KEYS.REDIRECT) ??
        new URL(ABSOLUTE_ROUTES.ROOT, window.location.origin).toString();

      if (currentTab === SWITCH_TABS.SUCCESS) {
        const withSuccessParam = new URL(redirectTo);
        withSuccessParam.searchParams.set(
          SEARCH_PARAM_KEYS.SUBSCRIPTION_SUCCESS,
          'true'
        );

        redirectTo = withSuccessParam.toString();
      }

      router.replace(redirectTo, {
        scroll: false,
      });

      setTimeout(async () => {
        await refetchCredits();
      }, 2000);
    }

    setIsOpen(argIsOpen);
  };

  const closeHandler = async () => {
    await onOpenChangeHandler(false);
  };

  useEffect(() => {
    // this is to ensure that the modal is always in the default state when opened
    if (isOpen) {
      setCurrentTab(SWITCH_TABS.OPTIONS);
    }
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  const needsMemberRemoval = useMemo(() => {
    return (
      changeToPlan.seats > 0 &&
      (selectedOrganization?.total_members ?? 0) > changeToPlan.seats
    );
  }, [changeToPlan.seats, selectedOrganization?.total_members]);

  return {
    isOpen,
    onOpenChangeHandler,
    currentTab,
    setCurrentTab,
    setErrorMutate,
    closeHandler,
    selectedTimeFrame,
    setSelectedTimeFrame,
    isChangingPlan,
    isSwitchPlanImmediately,
    tryAgainHandler,
    currentSubscription,
    prorationResponse,
    isProrationLoading,
    isProrationError,
    needsMemberRemoval,
  };
};
