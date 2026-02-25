'use client';

import type { AuthServerResponse } from '@repo/libs/api-clients/auth-client';
import type {
  ErrorResponse,
  SuccessResponse,
} from '@repo/libs/http-client/http-client.types';
import type {
  AuthQueryParam,
  RedirectionResponse,
} from '@/services/auth-services/social';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { clientEnv } from '@repo/env/client';
import { useMutation } from '@tanstack/react-query';

import Cookies from 'js-cookie';
import { toast } from '@/components/toast';
import { verifyUserSession } from '@/services/auth-services/auth';
import { saveAuthTokens } from '@/utils/auth/token';
import { extractHTTPClientErrorMessage } from '@/utils/error';

export const useAuthMutation = <Payload>(
  mutationFn: (
    payload: Payload,
    queryParam?: AuthQueryParam
  ) => Promise<SuccessResponse<AuthServerResponse<RedirectionResponse>>>
) => {
  return useMutation<
    SuccessResponse<AuthServerResponse<RedirectionResponse>>,
    Error | ErrorResponse<Error | null>,
    Payload
  >({
    mutationFn: (payload) =>
      mutationFn(payload, {
        redirect: clientEnv.NEXT_PUBLIC_APP_URL,
      }),
    onSuccess: async ({
      data: {
        result: { redirect },
      },
    }) => {
      const url = new URL(redirect);
      const token = url.searchParams.get(SEARCH_PARAM_KEYS.TOKEN);
      if (!token) throw new Error('No auth token received from server');

      const userSessionResult = await verifyUserSession(token);

      saveAuthTokens({
        [COOKIE_KEYS.TOKEN]: userSessionResult.sessionToken,
        [COOKIE_KEYS.REFRESH_TOKEN]: userSessionResult.refreshToken,
        [COOKIE_KEYS.TOKEN_EXPIRES_IN]: userSessionResult.tokenExpiresIn,
        [COOKIE_KEYS.IS_PASSWORD]: userSessionResult.user.isPassword,
        cookies: Cookies,
      });

      const urlSearchParams = new URLSearchParams(url.searchParams);

      const currentUrlSearchParams = new URLSearchParams(
        new URL(window.location.href).searchParams
      );
      const potentialRedirectUrl = currentUrlSearchParams.get(
        SEARCH_PARAM_KEYS.REDIRECT
      );
      const utmModel = urlSearchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

      if (potentialRedirectUrl) {
        const redirectUrl = new URL(potentialRedirectUrl);
        redirectUrl.searchParams.set(
          SEARCH_PARAM_KEYS.IS_SIGN_UP,
          urlSearchParams.get(SEARCH_PARAM_KEYS.IS_SIGN_UP) ?? 'false'
        );
        if (utmModel) {
          redirectUrl.searchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);
        }
        window.location.href = redirectUrl.toString();
      } else {
        url.searchParams.delete(SEARCH_PARAM_KEYS.TOKEN);
        if (utmModel) {
          url.searchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);
        }

        window.location.href = url.toString();
      }
    },
    onError: (error) => {
      toast.error(extractHTTPClientErrorMessage(error));
    },
  });
};
