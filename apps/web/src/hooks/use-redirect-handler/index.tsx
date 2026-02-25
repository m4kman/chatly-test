import type { QueryParam } from '@repo/types/params';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { getURLWithParams } from '@repo/utils/url';
import { useRouter } from 'next/navigation';

import { useUserStoreContext } from '@/stores/user-store';

interface RedirectUrlParams {
  baseRedirectUrl: string;
  redirectSearchParams?: QueryParam;
  redirectWithAuth: boolean;
}

export const useRedirectHandler = () => {
  const router = useRouter();
  const user = useUserStoreContext((state) => state.user);

  /**
   * Generates the final redirect URL based on the provided parameters.
   * @param {RedirectUrlParams} params - The parameters for the redirect URL.
   * @returns {string} - The final redirect URL.
   */
  const getRedirectUrl = ({
    baseRedirectUrl,
    redirectSearchParams,
    redirectWithAuth,
  }: RedirectUrlParams) => {
    const redirectURL = getURLWithParams(
      baseRedirectUrl,
      {
        ...redirectSearchParams,
      },
      true
    );

    if (redirectWithAuth && !user) {
      const finalURL = getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
        [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL,
      });
      return finalURL;
    }

    return redirectURL;
  };

  const handleRedirect = ({
    baseRedirectUrl,
    redirectSearchParams,
    redirectWithAuth,
  }: RedirectUrlParams) => {
    const finalURL = getRedirectUrl({
      baseRedirectUrl,
      redirectSearchParams,
      redirectWithAuth,
    });
    router.push(finalURL);
  };

  return { handleRedirect, getRedirectUrl };
};
