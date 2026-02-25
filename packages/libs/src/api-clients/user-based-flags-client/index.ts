import type { UserBasedFlagsClientErrorResponse } from './user-based-flags-client.types';

import { clientEnv } from '@repo/env/client';
import { getDefaultHeaders } from '@repo/utils/auth';
import { HTTPClient } from '../../http-client';

const userBasedFlagsClientDefaultHeaders = getDefaultHeaders() as Record<
  string,
  string
>;
userBasedFlagsClientDefaultHeaders['Content-Type'] = 'application/json';

export const userBasedFlagsClient =
  new HTTPClient<UserBasedFlagsClientErrorResponse>({
    baseURL: clientEnv.NEXT_PUBLIC_FLAGS_API_URL,
    defaultHeadersGenerator: () => userBasedFlagsClientDefaultHeaders,
  });

export * from './user-based-flags-client.types';
