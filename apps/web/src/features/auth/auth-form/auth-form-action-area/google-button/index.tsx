'use client';

import type { FC } from 'react';
import { GoogleIcon } from '@repo/icons/google';
import { Button } from '@repo/ui/button';

import { Spinner } from '@/components/spinner';
import { useIsDesktopExtraLarge } from '@/hooks/media-query';

import { useGoogleButton } from './use-google-button';

export const GoogleButton: FC = () => {
  const { googlePopup, googleAuthMutation } = useGoogleButton();
  const isDesktopExtraLarge = useIsDesktopExtraLarge();
  return (
    <div className="w-full">
      <Button
        variant="primary"
        size={isDesktopExtraLarge ? 'xl' : 'lg'}
        shape="pill"
        className="w-full"
        onClick={googlePopup}
      >
        {googleAuthMutation.isPending ? (
          <Spinner className="my-auto size-4 text-inverse" />
        ) : (
          <>
            <GoogleIcon className="size-5" />
            Continue with Google
          </>
        )}
      </Button>
    </div>
  );
};
