import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { getDefaultHeaders } from '@repo/utils/auth';

export const getDefaultHeadersWithOrgId = (): HeadersInit => {
  const headers: HeadersInit = {};

  try {
    const persisted = localStorage.getItem(LOCAL_STORAGE_KEYS.ORGANIZATION_ID);
    const organizationId = persisted
      ? JSON.parse(persisted)?.state?.organizationId
      : null;

    if (organizationId) {
      headers['X-Org-Id'] = organizationId;
    }
  } catch {
    //
  }

  const finalHeaders: HeadersInit = {
    ...headers,
    ...getDefaultHeaders(),
  };

  return finalHeaders;
};
