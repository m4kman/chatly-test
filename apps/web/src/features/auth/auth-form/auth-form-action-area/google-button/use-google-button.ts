import { useGoogleLogin } from '@react-oauth/google';
import { SignupChannel } from '@repo/constants/analytic-events/signup';

import { useGoogleAuth } from '@/hooks/auth/social';

import { onClickWithAnalyticsTriggerWrapper } from '../auth-form-action.utils';

export const useGoogleButton = () => {
  const googleAuthMutation = useGoogleAuth();

  const googlePopup = useGoogleLogin({
    onSuccess: (data) => {
      googleAuthMutation.mutate({
        access_token: data.code,
      });
    },
    flow: 'auth-code',
  });

  return {
    googlePopup: () =>
      onClickWithAnalyticsTriggerWrapper(googlePopup, SignupChannel.GOOGLE),
    googleAuthMutation,
  };
};
