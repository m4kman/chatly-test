import { useGoogleOneTapLogin } from '@react-oauth/google';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SignupChannel } from '@repo/constants/analytic-events/signup';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useDialogStore } from '@repo/stores/dialog-store';
import { usePathname } from 'next/navigation';

import { useMemo } from 'react';
import { toast } from '@/components/toast';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useGoogleOneTapAuth } from '@/hooks/auth/social';
import { useLogout } from '@/hooks/auth/use-logout';
import { useIsDesktop, useIsLaptop } from '@/hooks/media-query';
import { useUserStoreContext } from '@/stores/user-store';

export const InitializeGoogleOneTap = () => {
  const googleOneTapAuthMutation = useGoogleOneTapAuth();

  const user = useUserStoreContext((state) => state.user);
  const isAnyDialogOpen = useDialogStore((state) => state.isAnyDialogOpen);
  const dialogOpen = useMemo(() => {
    return isAnyDialogOpen();
  }, [isAnyDialogOpen]);
  const { spotlight: ImageGenSpotlight } = useImageGenConfigContext();
  const isDesktop = useIsDesktop();
  const isLaptop = useIsLaptop();
  const pathname = usePathname();
  const logout = useLogout();
  const isOneTapDisabled =
    !!user ||
    dialogOpen ||
    (!isDesktop && pathname === ABSOLUTE_ROUTES.AUTH) ||
    (!isLaptop && ImageGenSpotlight);

  useGoogleOneTapLogin({
    onSuccess: ({ credential }) => {
      if (!credential) {
        toast.error('One-tap credential not found');
        return;
      }
      // set session storage for analytics for signup channel
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.SIGNUP_CHANNEL,
        SignupChannel.GOOGLE
      );

      googleOneTapAuthMutation.mutate({
        credential,
      });
    },
    onError: () => {
      // FedCM errors (NetworkError) are expected in development or when
      // the browser doesn't support it - don't logout or show error for these
      if (process.env.NODE_ENV === 'development') {
        console.warn('[Google One Tap] FedCM not available in development');
        return;
      }
      // logout to prevent infinite auto login loop
      logout();
      toast.error('One-tap failed');
    },
    disabled: isOneTapDisabled,
    auto_select: true,
    cancel_on_tap_outside: false,
    // FedCM provides better UX but may not work in all environments
    // Disable in development where it commonly fails with NetworkError
    use_fedcm_for_prompt: process.env.NODE_ENV === 'production',
  });

  return null;
};
