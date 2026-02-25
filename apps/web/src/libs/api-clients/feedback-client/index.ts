import { clientEnv } from '@repo/env/client';
import { HTTPClient } from '@repo/libs/http-client';
import { getDefaultHeaders } from '@repo/utils/auth';

export const feedbackClient = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_FEEDBACK_API_URL,
  defaultHeadersGenerator: getDefaultHeaders,
});
