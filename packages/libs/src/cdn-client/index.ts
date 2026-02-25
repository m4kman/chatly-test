import { clientEnv } from '@repo/env/client';

import { HTTPClient } from '../http-client';

export const cdnClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_APP_CDN_URL,
});
