'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { clientEnv } from '@repo/env/client';
import { disableConsoleLogsForProduction } from '@repo/utils/console';
import Cookies from 'js-cookie';

import { useEffect } from 'react';
import { InitializeToast } from '@/components/toast';

import { useUserStoreContext } from '@/stores/user-store';
import { InitializeAPIClientAuthRefreshInterceptors } from './api-client-initializer-interceptor';
import { TriggerUserAuthAnalytic } from './auth-analytic-initializer';
import { ChurnkeyInitializer } from './churnkey';
import { InitializeGoogleOneTap } from './initialize-google-one-tap';
import { InitializeSocket } from './initialize-socket';
import { InitializeUserPersonalities } from './initialize-user-personalities';
import { RegisterGlobalUnload } from './register-global-unload';
import { SaveSearchParam } from './save-search-params';
import { TriggerSessionStartAnalytic } from './session-start-analytic';

export const Initializer: FC<PropsWithChildren> = ({ children }) => {
  const hasSharedStripe = useUserStoreContext((state) => state.hasSharedStripe);

  useEffect(() => {
    Cookies.set(COOKIE_KEYS.PRODUCT, clientEnv.NEXT_PUBLIC_APP_NAME);
    disableConsoleLogsForProduction();
  }, []);

  return (
    <>
      <GoogleOAuthProvider clientId={clientEnv.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
        <InitializeGoogleOneTap />
      </GoogleOAuthProvider>
      <InitializeAPIClientAuthRefreshInterceptors />
      <TriggerUserAuthAnalytic />
      <TriggerSessionStartAnalytic />
      <SaveSearchParam />
      <InitializeSocket />
      <RegisterGlobalUnload />
      <InitializeUserPersonalities />
      <ChurnkeyInitializer hasSharedStripe={hasSharedStripe} />
      {children}
      <InitializeToast />
    </>
  );
};
