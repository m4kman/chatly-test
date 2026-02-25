'use client';

import type { AuthServerResponse } from '@repo/libs/api-clients/auth-client';
import type { HTTPClientRequestInit } from '@repo/libs/http-client/interceptor-manager/interceptor-manager.types';
import type {
  AppleAuthPayload,
  AuthQueryParam,
  DiscordAuthPayload,
  FacebookAuthPayload,
  GoogleAuthPayload,
  GoogleOneTapAuthPayload,
  RedirectionResponse,
} from './social.types';
import { SOCIAL_AUTH_API_PATHS } from '@repo/constants/social-auth-api-paths';

import { authClient } from '@repo/libs/api-clients/auth-client';

const baseURL = '/auth/social';

const defaultHeaders = {
  'Content-Type': 'application/json',
};

const commonPostAuthServiceHelper = async <
  Payload extends HTTPClientRequestInit['body'],
  Response,
>(
  payload: Payload,
  path: string,
  queryParam?: AuthQueryParam
) => {
  const data = await authClient.post<AuthServerResponse<Response>>(
    `${baseURL}${path}`,
    { body: payload, params: queryParam, headers: defaultHeaders },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const googleAuth = async (
  payload: GoogleAuthPayload,
  queryParam?: AuthQueryParam
) =>
  commonPostAuthServiceHelper<GoogleAuthPayload, RedirectionResponse>(
    payload,
    SOCIAL_AUTH_API_PATHS.googleInApp,
    queryParam
  );

export const facebookAuth = async (
  payload: FacebookAuthPayload,
  queryParam?: AuthQueryParam
) =>
  commonPostAuthServiceHelper<FacebookAuthPayload, RedirectionResponse>(
    payload,
    SOCIAL_AUTH_API_PATHS.facebook,
    queryParam
  );

export const discordAuth = async (
  payload: DiscordAuthPayload,
  queryParam?: AuthQueryParam
) =>
  commonPostAuthServiceHelper<DiscordAuthPayload, RedirectionResponse>(
    payload,
    SOCIAL_AUTH_API_PATHS.discord,
    queryParam
  );

export const googleOneTapAuth = async (
  payload: GoogleOneTapAuthPayload,
  queryParam?: AuthQueryParam
) =>
  commonPostAuthServiceHelper<GoogleOneTapAuthPayload, RedirectionResponse>(
    payload,
    SOCIAL_AUTH_API_PATHS.googleOneTap,
    queryParam
  );

export const appleAuth = async (
  payload: AppleAuthPayload,
  queryParam?: AuthQueryParam
) =>
  commonPostAuthServiceHelper<AppleAuthPayload, RedirectionResponse>(
    payload,
    SOCIAL_AUTH_API_PATHS.apple,
    queryParam
  );

export * from './social.types';
