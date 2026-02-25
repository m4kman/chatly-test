import { clientEnv } from '@repo/env/client';
import { HTTPClient } from '@repo/libs/http-client';

import { getDefaultHeadersWithOrgId } from '@/utils/auth/headers';

export const baseAPIClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT,
  defaultHeadersGenerator: getDefaultHeadersWithOrgId,
});
