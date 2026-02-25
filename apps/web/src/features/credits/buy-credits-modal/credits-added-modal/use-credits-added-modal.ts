'use client';

import type { TopupsDetails } from '@repo/types/remote-config';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { DialogName } from '@repo/constants/dialogs';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import Cookies from 'js-cookie';
import { useQueryState } from 'nuqs';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useShallow } from 'zustand/shallow';
import { toast } from '@/components/toast';
import { useGetOrganizationCredits } from '@/hooks/organization/use-get-organization-credits';
import { useExpireCheckoutSession } from '@/hooks/payment/subscription';
import { getAuthHeader } from '@/utils/auth/common';

export const useCreditsAddedModal = () => {
  const [topupAllowanceItems, setTopupAllowanceItems] =
    useState<TopupsDetails>();
  const [creditsAdded, setCreditsAdded] = useState('0');
  const topupDetails = useRemoteConfigStoreContext(
    (state) => state.topupsDetails
  );
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.CREDITS_ADDED_MODAL),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const [sessionId, setSessionId] = useQueryState(SEARCH_PARAM_KEYS.SESSION_ID);

  const { mutateAsync: expireCheckoutSessionAsync } =
    useExpireCheckoutSession();
  const { data: credits } = useGetOrganizationCredits();
  const hasProcessedRef = useRef(false);

  useEffect(() => {
    if (hasProcessedRef.current) return;

    const hasInitiatedTopup = sessionStorage.getItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_TOPUP_CHECKOUT
    );

    const topupCreditsTokens = sessionStorage.getItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.TOPUP_CREDITS_TOKENS
    );

    const topupItem = topupDetails.find(
      (detail) => detail.tokens === Number(topupCreditsTokens)
    );

    setCreditsAdded(topupCreditsTokens ?? '0');
    setTopupAllowanceItems(topupItem);

    if (!hasInitiatedTopup || !sessionId) return;

    hasProcessedRef.current = true;

    const processTopUpSuccess = async () => {
      try {
        const authHeader = getAuthHeader(
          Cookies.get(COOKIE_KEYS.TOKEN) ?? null
        );
        await expireCheckoutSessionAsync({
          checkoutSessionId: sessionId,
          ...authHeader,
        });
        setDialogOpen(DialogName.CREDITS_ADDED_MODAL, true);
      } catch {
        toast.error('There was an error processing your top-up');
      } finally {
        sessionStorage.removeItem(
          SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_TOPUP_CHECKOUT
        );
        sessionStorage.removeItem(
          SUBSCRIPTION_SESSION_STORAGE_KEYS.TOPUP_CREDITS_TOKENS
        );
        setSessionId(null);
      }
    };

    processTopUpSuccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.CREDITS_ADDED_MODAL, open);
    },
    [setDialogOpen]
  );

  const handleContinue = useCallback(() => {
    setDialogOpen(DialogName.CREDITS_ADDED_MODAL, false);
  }, [setDialogOpen]);

  const totalCreditsBalance = credits?.total.toLocaleString('en-us') ?? '0';

  return {
    isOpen,
    handleOpenChange,
    handleContinue,
    creditsAdded,
    allowanceItems: topupAllowanceItems,
    totalCreditsBalance,
  };
};
