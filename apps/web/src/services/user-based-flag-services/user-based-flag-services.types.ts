import type { UserBasedFlagKey } from '@repo/constants/user-based-flags';

export interface GetSingleUserFlagResponse {
  status: boolean;
}

export interface GetSingleUserFlagPayload {
  name: UserBasedFlagKey;
}

export interface UserFlag {
  id: UserBasedFlagKey;
  name: string;
  status: boolean;
}

export interface GetAllUserFlagsResponse {
  flags: UserFlag[];
}

export interface UpdateUserFlagResponse {
  flagId: number;
  status: boolean;
}

export interface UpdateUserFlagPayload extends Record<string, unknown> {
  name: UserBasedFlagKey;
  status: boolean;
}
