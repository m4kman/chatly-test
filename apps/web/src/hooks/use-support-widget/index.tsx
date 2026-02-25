import { FEATURE_FLAGS } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { usePathname } from 'next/navigation';
import { useCallback } from 'react';

import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

export const useSupportWidget = (requirePremium: boolean) => {
  const pathname = usePathname();

  const isAuthOpen = pathname?.includes(ABSOLUTE_ROUTES.AUTH);
  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const featureFlags = useRemoteConfigStoreContext(
    (state) => state.featureFlags
  );

  const isSupportPage = pathname === ABSOLUTE_ROUTES.SUPPORT;

  const checkIfIsPathAllowed = useCallback(() => {
    if (!featureFlags?.[FEATURE_FLAGS.CHATBASE]) return false;

    if (featureFlags?.[FEATURE_FLAGS.CHATBASE].paths.isEnabledForAll) {
      return true;
    }

    const shouldMatchExact =
      featureFlags?.[FEATURE_FLAGS.CHATBASE].paths.shouldMatchExact;

    return featureFlags?.[FEATURE_FLAGS.CHATBASE].paths.allowedRoutes.some(
      (path) => {
        if (shouldMatchExact) {
          return pathname === path;
        }

        return pathname?.startsWith(path);
      }
    );
  }, [featureFlags, pathname]);

  let hideWidget = false;

  if (isAuthOpen) {
    hideWidget = true;
  } else if (!isSupportPage && requirePremium) {
    hideWidget = !isSubscriptionActive;
  }

  if (!checkIfIsPathAllowed()) {
    hideWidget = true;
  }

  return {
    chatbaseEnabled: featureFlags?.[FEATURE_FLAGS.CHATBASE].isEnabled,
    hideWidget,
  };
};
