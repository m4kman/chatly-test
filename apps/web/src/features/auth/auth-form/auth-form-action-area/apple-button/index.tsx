'use client';

import type { FC } from 'react';
import type { AppleAuthResponse } from 'react-apple-signin-auth';
import { SignupChannel } from '@repo/constants/analytic-events/signup';
import { AppStoreIcon } from '@repo/icons/platforms/app-store';
import { Button } from '@repo/ui/button';
import AppleSignin from 'react-apple-signin-auth';

import { SpinnerButton } from '@/components/spinner-button';

import { onClickWithAnalyticsTriggerWrapper } from '../auth-form-action.utils';

import { useAppleButton } from './use-apple-button';

interface AppleButtonRenderPropParams {
  onClick: () => void;
}

export const AppleButton: FC = () => {
  const { appleAuthMutation, isDesktopExtraLarge, appleAuthOptions } =
    useAppleButton();

  return (
    <AppleSignin
      authOptions={appleAuthOptions}
      onSuccess={(response: AppleAuthResponse) => {
        appleAuthMutation.mutate({
          authorizationCode: response.authorization.code,
          redirect_uri: appleAuthOptions.redirectURI,
        });
      }}
      onError={() => {
        /* empty */
      }}
      uiType="light"
      render={(props: AppleButtonRenderPropParams) => {
        if (appleAuthMutation.isPending) return <SpinnerButton />;
        return (
          <Button
            variant="secondary"
            size={isDesktopExtraLarge ? 'xl' : 'lg'}
            shape="pill"
            className="w-full"
            onClick={() =>
              onClickWithAnalyticsTriggerWrapper(
                props.onClick,
                SignupChannel.APPLE
              )
            }
          >
            <AppStoreIcon className="size-6" />
            Continue with Apple
          </Button>
        );
      }}
    />
  );
};
