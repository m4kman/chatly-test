'use client';

import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { parseAsBoolean, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { useCheckoutToTopUp, useGetTopUps } from '@/hooks/payment/subscription';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';
import { mapStripePriceToCreditPlan } from './buy-credits-modal.utils';

export const useBuyCreditsModal = () => {
  const topupsDetails = useRemoteConfigStoreContext(
    (state) => state.topupsDetails
  );
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.BUY_CREDITS_MODAL),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const [creditsTopup, setCreditsTopup] = useQueryState(
    SEARCH_PARAM_KEYS.CREDITS_TOPUP,
    parseAsBoolean
  );

  const { data: topUpPrices, isLoading } = useGetTopUps({ enabled: isOpen });
  const checkoutMutation = useCheckoutToTopUp();

  const creditPlans = useMemo(
    () =>
      topUpPrices?.map((item, idx) => {
        const topup = topupsDetails?.find(
          (detail) => detail.tokens === item.tokens
        );
        return mapStripePriceToCreditPlan(item, idx, topup);
      }) ?? [],
    [topUpPrices, topupsDetails]
  );

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.BUY_CREDITS_MODAL, open);
      if (!open) {
        setCreditsTopup(null);
      }
    },
    [setDialogOpen, setCreditsTopup]
  );

  const handleBuyNow = useCallback(
    (stripePriceId: string, tokens: string) => {
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_TOPUP_CHECKOUT,
        'true'
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TOPUP_CREDITS_TOKENS,
        tokens
      );
      checkoutMutation.mutate(stripePriceId, {
        onSuccess: handleRedirectSuccess,
        onError: (error) => {
          sessionStorage.removeItem(
            SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_TOPUP_CHECKOUT
          );
          handleRedirectError(error);
        },
      });
    },
    [checkoutMutation]
  );

  useEffect(() => {
    if (creditsTopup) {
      setDialogOpen(DialogName.BUY_CREDITS_MODAL, true);
    }
  }, [creditsTopup, setDialogOpen]);

  return {
    isOpen,
    isLoading,
    isPurchasing: checkoutMutation.isPending,
    handleOpenChange,
    handleBuyNow,
    creditPlans,
  };
};
