import { AUTH_TRIGGERS } from '@repo/constants/analytic-events/auth-triggers';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { getURLWithParams } from '@repo/utils/url';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { useCarryForward } from '@/hooks/use-carry-forward';

export const useLoginButton = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const { clearCarryForward } = useCarryForward();

  const onClickHandler = () => {
    clearCarryForward();
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AUTH_TRIGGER,
      AUTH_TRIGGERS.BUTTON_LOGIN
    );

    const redirectUrl = new URL(pathname, window.location.origin);
    redirectUrl.search = searchParams.toString();

    const authUrl = getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
      [SEARCH_PARAM_KEYS.REDIRECT]: redirectUrl.href,
    });

    router.push(authUrl);
  };

  return {
    onClickHandler,
  };
};
