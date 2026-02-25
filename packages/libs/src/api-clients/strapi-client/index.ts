import { clientEnv } from '@repo/env/client';

import { HTTPClient } from '../../http-client';

const getDefaultHeadersforStrapi = () => {
  const headers: HeadersInit = {};
  headers.Authorization = `Bearer ${clientEnv.NEXT_PUBLIC_STRAPI_API_KEY}`;
  headers['Content-Type'] = 'application/json';
  return headers;
};

export const strapiClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_STRAPI_API_URL,
  defaultHeadersGenerator: getDefaultHeadersforStrapi,
});
