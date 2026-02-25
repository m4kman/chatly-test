import type {
  CreateUserPersonalityParams,
  GetFreeUserQuotaResponse,
  GetUserPersonalitiesResponse,
  GetUserSettingsResponse,
  UpdateUserPersonalityParmas,
  UpdateUserSettingsParams,
  UpdateUserSettingsPayload,
} from './user-service.types';
import { clientEnv } from '@repo/env/client';
import { baseAPIClient } from '@/libs/api-clients/base-client';

const USER_PATH = clientEnv.NEXT_PUBLIC_USER_API_PATH;

export const getUserPersonalities = async () => {
  const { data } = await baseAPIClient.get<GetUserPersonalitiesResponse>(
    `${USER_PATH}/preferences`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const createUserPersonality = async ({
  name,
  occupation,
  traits,
  additionalContext,
  presetName,
}: CreateUserPersonalityParams) => {
  const payload = new FormData();

  payload.set(
    'preferences',
    JSON.stringify({
      name,
      occupation,
      traits,
      additional_context: additionalContext,
      preset_name: presetName,
    })
  );

  const { data } = await baseAPIClient.post<Record<'id', string>>(
    `${USER_PATH}/preferences`,
    {
      body: payload,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const updateUserPersonality = async ({
  name,
  occupation,
  traits,
  additionalContext,
  presetName,
  id,
}: UpdateUserPersonalityParmas) => {
  const payload = new FormData();

  payload.set(
    'preferences',
    JSON.stringify({
      name,
      occupation,
      traits,
      additional_context: additionalContext,
      preset_name: presetName,
    })
  );

  const { data } = await baseAPIClient.put(
    `${USER_PATH}/preferences/${id}`,
    {
      body: payload,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const deleteUserPersonality = async (id: string) => {
  const { data } = await baseAPIClient.delete(
    `${USER_PATH}/preferences/${id}`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getUserSettings = async (headers?: HeadersInit | undefined) => {
  const { data } = await baseAPIClient.get<GetUserSettingsResponse>(
    `${USER_PATH}/settings`,
    {
      headers,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const updateUserSettings = async ({
  memoryEnabled,
  selectedPersonalization,
}: UpdateUserSettingsParams) => {
  const formData = new FormData();
  const payload: UpdateUserSettingsPayload = {};
  if (memoryEnabled) payload.memories_enabled = memoryEnabled;
  if (selectedPersonalization)
    payload.selected_personalization = selectedPersonalization;
  formData.set('settings', JSON.stringify(payload));

  const { data } = await baseAPIClient.put(
    `${USER_PATH}/settings`,
    {
      body: formData,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getFreeUserQuota = async () => {
  const { data } = await baseAPIClient.get<GetFreeUserQuotaResponse>(
    `${USER_PATH}/quota`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};
