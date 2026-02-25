import { clientEnv } from '@repo/env/client';

import { getDefaultHeaders } from '@repo/utils/auth';
import { HTTPClient } from '../../http-client';

export const uploadClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_UPLOADS_API_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});

export const uploadClientWithoutInterceptor = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_UPLOADS_API_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});

export * from './upload-client.types';
