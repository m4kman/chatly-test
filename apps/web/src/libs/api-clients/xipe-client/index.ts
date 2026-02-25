import { clientEnv } from '@repo/env/client';
import HTTPClient from '@repo/libs/http-client';
import { getDefaultHeaders } from '@repo/utils/auth';

export const xipeClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_XIPE_BASE_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});
