import { clientEnv } from '@repo/env/client';
import { HTTPClient } from '@repo/libs/http-client';

export const authClientWithoutInterceptors = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_AUTH_API_URL,
});
