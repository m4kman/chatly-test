import type { AuthServerResponse } from '@repo/libs/api-clients/auth-client';
import type { User } from '@repo/types/user';
import { clientEnv } from '@repo/env/client';

import { authClientWithoutInterceptors } from '../auth-services.utils';

const baseURL = '/user/@me';

export const getMe = async (headers?: HeadersInit | undefined) => {
  const {
    data: { result },
  } = await authClientWithoutInterceptors.get<AuthServerResponse<User>>(
    `${baseURL}`,
    {
      cache: 'no-store',
      headers,
    },
    {
      throwOnError: true,
    }
  );

  return result;
};

export const forgetPassword = async (playload: { email: string }) => {
  const { data } = await authClientWithoutInterceptors.post<
    AuthServerResponse<string>
  >(
    `/auth/password/forget`,
    {
      params: {
        redirect: clientEnv.NEXT_PUBLIC_APP_URL,
        product: clientEnv.NEXT_PUBLIC_APP_NAME.toLowerCase(),
      },
      body: playload,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};
