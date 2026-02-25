'use client';

import type { FC } from 'react';
import FacebookLogin from '@greatsumini/react-facebook-login';
import { SignupChannel } from '@repo/constants/analytic-events/signup';
import { clientEnv } from '@repo/env/client';
import { FacebookWithBgIcon } from '@repo/icons/facebook-with-bg';
import { Button } from '@repo/ui/button';
import { useIsClient } from 'usehooks-ts';

import { SpinnerButton } from '@/components/spinner-button';
import { useFacebookAuth } from '@/hooks/auth/social';
import { useIsDesktopExtraLarge } from '@/hooks/media-query';

import { onClickWithAnalyticsTriggerWrapper } from '../auth-form-action.utils';

export const FacebookButton: FC = () => {
  const isClient = useIsClient();
  const facebookAuthMutation = useFacebookAuth();
  const isDesktopExtraLarge = useIsDesktopExtraLarge();

  if (!isClient) return <SpinnerButton />;

  return (
    <FacebookLogin
      appId={clientEnv.NEXT_PUBLIC_FACEBOOK_APP_ID}
      render={({ onClick }) => {
        if (facebookAuthMutation.isPending) return <SpinnerButton />;
        return (
          <Button
            variant="secondary"
            size={isDesktopExtraLarge ? 'xl' : 'lg'}
            shape="pill"
            className="w-full"
            onClick={() =>
              onClickWithAnalyticsTriggerWrapper(
                onClick ?? (() => {}),
                SignupChannel.FACEBOOK
              )
            }
          >
            <FacebookWithBgIcon />
            Continue with Facebook
          </Button>
        );
      }}
      onSuccess={({ accessToken }) =>
        facebookAuthMutation.mutate({
          access_token: accessToken,
        })
      }
    />
  );
};
