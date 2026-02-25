import type { User } from '@repo/types/user';

export interface RefreshTokenResponse {
  sessionToken: string;
  refreshToken: string;
  tokenExpiresIn: number;
}

export interface VerifySessionResponse {
  user: User;
  sessionToken: string;
  refreshToken: string;
  tokenExpiresIn: number;
}

export type ImpersonateUserPayload = {
  bearerToken: string;
} & (
  | {
      email: string;
    }
  | {
      userId: string;
    }
  | {
      stripeCustomerId: string;
    }
);

export interface GenerateImagineHashResponse {
  hash: string;
  expiresIn: number;
}

export interface ConsumeImagineHashResponse {
  sessionToken: string;
  refreshToken: string;
  tokenExpiresIn: number;
}
