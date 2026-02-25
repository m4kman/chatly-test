import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useDialogStore } from '@repo/stores/dialog-store';
import { matchPathname } from '@repo/utils/url';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect } from 'react';

import { APIEndpointsEnum } from '@/constants/api-constants';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserStoreContext } from '@/stores/user-store';
import { getSubscriptionCTAModalLocalStorageKey } from '@/utils/subscription';

export const useHandleProModal = () => {
  const user = useUserStoreContext((state) => state.user);

  const openDialog = useDialogStore((state) => state.openDialog);
  const openProModal = useCallback(() => {
    openDialog(DialogName.PRO_MODAL);
  }, [openDialog]);

  const { hasReachedLimit } = usePromptLimits();

  const hasConsumedCredits =
    hasReachedLimit(APIEndpointsEnum.IMAGE_GENERATE) ||
    hasReachedLimit(APIEndpointsEnum.AGENT_COMPLETIONS) ||
    hasReachedLimit(APIEndpointsEnum.DOC_COMPLETIONS);

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const pathname = usePathname();

  useEffect(() => {
    if (!user || pathname === ABSOLUTE_ROUTES.LANDING_PAGE) {
      return;
    }
    const subscriptionCTALocalStorageKey =
      getSubscriptionCTAModalLocalStorageKey(user.id);

    if (
      !isSubscriptionActive &&
      !hasConsumedCredits &&
      localStorage.getItem(subscriptionCTALocalStorageKey) !== 'true'
    ) {
      localStorage.setItem(subscriptionCTALocalStorageKey, 'true');
      if (
        matchPathname(pathname, ABSOLUTE_ROUTES.STRIPE_REDIRECT, false) ===
        false
      ) {
        openProModal();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubscriptionActive, pathname, user, hasConsumedCredits]);
};
