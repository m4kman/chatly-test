import { clientEnv } from '@repo/env/client';

import { getDefaultHeaders } from '@repo/utils/auth';
import { HTTPClient } from '../../http-client';

export const authClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_AUTH_API_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});

export * from './auth-client.types';
