import type {
  Persona,
  PersonaGetResponse,
  PersonaUpdateResponse,
} from '@repo/types/persona';
import { authClient } from '@repo/libs/api-clients/auth-client';

import { getBearerToken } from '@/utils/auth/token';

export const getUserPersona = async (
  bearerToken: string | undefined = undefined
) => {
  const token = bearerToken ? `Bearer ${bearerToken}` : getBearerToken();

  return authClient.get<PersonaGetResponse>('/user/persona', {
    headers: { Authorization: token },
  });
};

export const updateUserPersona = async (
  persona: Persona,
  bearerToken: string | undefined = undefined
) => {
  const token = bearerToken ? `Bearer ${bearerToken}` : getBearerToken();

  return authClient.put<PersonaUpdateResponse>('/user/persona', {
    body: { persona },

    headers: {
      Authorization: token,
      'Content-Type': 'application/json',
    },
  });
};
