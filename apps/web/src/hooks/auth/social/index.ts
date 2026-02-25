import type { GoogleOneTapAuthPayload } from '@/services/auth-services/social';
import {
  appleAuth,
  discordAuth,
  facebookAuth,
  googleAuth,
  googleOneTapAuth,
} from '@/services/auth-services/social';

import { useAuthMutation } from './use-auth-mutataion';

export const useGoogleAuth = () => useAuthMutation(googleAuth);

export const useFacebookAuth = () => useAuthMutation(facebookAuth);

export const useDiscordAuth = () => useAuthMutation(discordAuth);

export const useGoogleOneTapAuth = () =>
  useAuthMutation((payload: GoogleOneTapAuthPayload) =>
    googleOneTapAuth(payload, { redirect: window.location.href })
  );

export const useAppleAuth = () => useAuthMutation(appleAuth);
