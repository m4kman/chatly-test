import type { RefObject } from 'react';
import { REQUEST_HEADERS } from '@repo/constants/request-headers';
import { sleepUntil } from '@repo/utils/common';

import { getBearerToken, handleTokenRestore } from '../auth/token';

export const authRefreshReqeustInterceptor = async ({
  config,
  logoutHandler,
  refreshRef,
}: {
  config: RequestInit;
  logoutHandler: () => void;
  refreshRef: RefObject<boolean>;
}) => {
  const headers = new Headers(config.headers);

  if (refreshRef.current) await sleepUntil(() => !refreshRef.current, 500);

  await handleTokenRestore({
    refreshRef,
    logoutHandler,
  });

  headers.set(REQUEST_HEADERS.AUTHORIZATION, getBearerToken());
  config.headers = headers;
  return config;
};
