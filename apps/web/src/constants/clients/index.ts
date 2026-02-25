import type { HTTPClient } from '@repo/libs/http-client';
import { uploadClient } from '@repo/libs/api-clients/upload-client';
import { userBasedFlagsClient } from '@repo/libs/api-clients/user-based-flags-client';

import { baseAPIClient } from '@/libs/api-clients/base-client';

export const AUTH_REFRESH_API_CLIENTS = {
  baseAPIClient,
  userBasedFlagsClient,
  uploadClient,
} satisfies Record<string, HTTPClient>;

export type AuthRefreshAPIClientKey = keyof typeof AUTH_REFRESH_API_CLIENTS;
