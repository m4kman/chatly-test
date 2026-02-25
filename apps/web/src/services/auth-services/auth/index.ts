import type { AuthServerResponse } from '@repo/libs/api-clients/auth-client';
import type {
  ConsumeImagineHashResponse,
  GenerateImagineHashResponse,
  ImpersonateUserPayload,
  RefreshTokenResponse,
  VerifySessionResponse,
} from './auth.types';

import { authClient } from '@repo/libs/api-clients/auth-client';

import { buildImpersonateUserPayload } from '@/utils/auth/common';

import { authClientWithoutInterceptors } from '../auth-services.utils';

const baseURL = '/auth/other';

export const getNewToken = async (refreshToken: string) => {
  if (!refreshToken) throw new Error('Refresh token is not available');
  const response = await authClientWithoutInterceptors.post<
    AuthServerResponse<RefreshTokenResponse>
  >(`${baseURL}/refresh/web`, {
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
  return response;
};

export const verifyUserSession = async (token: string) => {
  const {
    data: { result },
  } = await authClient.get<AuthServerResponse<VerifySessionResponse>>(
    `${baseURL}/user-info/`,
    {
      params: {
        token,
      },
    },
    {
      throwOnError: true,
    }
  );
  return result;
};

export const logout = async () => {
  await authClient.post(`${baseURL}/logout`, null, {
    throwOnError: true,
  });
};

export const impersonateUser = async (args: ImpersonateUserPayload) => {
  const payload = buildImpersonateUserPayload(args);
  const response = await authClient.post<
    AuthServerResponse<{ sessionToken: string }>
  >(`${baseURL}/impersonate`, {
    body: JSON.stringify(payload),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response;
};

export const generateImagineHash = async () => {
  const response = await authClient.post<
    AuthServerResponse<GenerateImagineHashResponse>
  >(`${baseURL}/session-hash`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response;
};

export const consumeImagineHash = async (hash: string, redirect: string) => {
  const response = await authClient.post<
    AuthServerResponse<ConsumeImagineHashResponse>
  >(`${baseURL}/session-hash/consume`, {
    params: {
      redirect,
    },
    body: JSON.stringify({ hash }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response;
};
export * from './auth.types';
