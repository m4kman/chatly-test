import { clientEnv } from '@repo/env/client';
import { useAppleAuth } from '@/hooks/auth/social';
import { useIsDesktopExtraLarge } from '@/hooks/media-query';

export const useAppleButton = () => {
  const appleAuthMutation = useAppleAuth();

  const isDesktopExtraLarge = useIsDesktopExtraLarge();

  const appleAuthOptions = {
    clientId: clientEnv.NEXT_PUBLIC_APPLE_CLIENT_ID,
    redirectURI: `${window.location.origin}/`,
    scope: 'email',
    state: 'sign_in',
    nonce: 'nonce',
    usePopup: true,
  };

  return {
    appleAuthMutation,
    isDesktopExtraLarge,
    appleAuthOptions,
  };
};
