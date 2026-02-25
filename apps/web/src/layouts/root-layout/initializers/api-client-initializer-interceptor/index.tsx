import type { AuthRefreshAPIClientKey } from '@/constants/clients';
import { typedObjectEntries } from '@repo/utils/object';

import { useEffect, useRef } from 'react';
import { AUTH_REFRESH_API_CLIENTS } from '@/constants/clients';
import { useLogout } from '@/hooks/auth/use-logout';
import { authRefreshReqeustInterceptor } from '@/utils/request-interceptor';

interface InterceptorId {
  clientKey: AuthRefreshAPIClientKey;
  id: number;
}

export const InitializeAPIClientAuthRefreshInterceptors = () => {
  const logoutHandler = useLogout();
  const refreshRef = useRef(false);

  useEffect(() => {
    const clientInterceptorIds: InterceptorId[] = typedObjectEntries(
      AUTH_REFRESH_API_CLIENTS
    ).map(([clientKey, client]) => {
      const id = client.interceptors.request.use(async (config) =>
        authRefreshReqeustInterceptor({
          config,
          refreshRef,
          logoutHandler,
        })
      );

      return { clientKey, id };
    });

    return () => {
      clientInterceptorIds.forEach(({ clientKey, id }) =>
        AUTH_REFRESH_API_CLIENTS[clientKey].interceptors.request.eject(id)
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};
