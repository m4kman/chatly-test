import type { UserBasedFlagsClientSuccessResponse } from '@repo/libs/api-clients/user-based-flags-client';
import type { HTTPClientRequestInit } from '@repo/libs/http-client/interceptor-manager/interceptor-manager.types';
import type {
  GetAllUserFlagsResponse,
  GetSingleUserFlagPayload,
  GetSingleUserFlagResponse,
  UpdateUserFlagPayload,
  UpdateUserFlagResponse,
} from './user-based-flag-services.types';

import { userBasedFlagsClient } from '@repo/libs/api-clients/user-based-flags-client';
import {
  UserBasedFlagsServicePlatform,
  UserBasedFlagsServicesEndpoints,
} from './user-based-flag-services.utils';

export const getSingleUserFlag = async ({ name }: GetSingleUserFlagPayload) => {
  const { data } = await userBasedFlagsClient.get<
    UserBasedFlagsClientSuccessResponse<GetSingleUserFlagResponse>
  >(
    UserBasedFlagsServicesEndpoints.USER_FLAGS,
    {
      params: {
        name,
        platform: UserBasedFlagsServicePlatform.CHATLY_WEB,
      },
      cache: 'no-cache',
    },
    {
      throwOnError: true,
    }
  );

  return data.result;
};

export const getAllUserFlags = async (
  requestOptions?: Omit<HTTPClientRequestInit, 'params'> | undefined | null
) => {
  const { data } = await userBasedFlagsClient.get<
    UserBasedFlagsClientSuccessResponse<GetAllUserFlagsResponse>
  >(
    UserBasedFlagsServicesEndpoints.ALL_USER_FLAGS,
    {
      cache: 'no-cache',
      ...(requestOptions ?? {}),
      params: {
        platform: UserBasedFlagsServicePlatform.CHATLY_WEB,
      },
    },
    {
      throwOnError: true,
    }
  );

  return data.result;
};

export const updateUserFlag = async (payload: UpdateUserFlagPayload) => {
  const { data } = await userBasedFlagsClient.post<
    UserBasedFlagsClientSuccessResponse<UpdateUserFlagResponse>
  >(
    UserBasedFlagsServicesEndpoints.USER_FLAGS,
    {
      body: {
        ...payload,
        platform: UserBasedFlagsServicePlatform.CHATLY_WEB,
      },
    },
    {
      throwOnError: true,
    }
  );

  return data.result;
};
