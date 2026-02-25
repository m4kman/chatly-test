import type { FC } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { clientEnv } from '@repo/env/client';

import { Divider } from '@/components/divider';

import { AppleButton } from './apple-button';
import { AuthEmailContinueForm } from './auth-email-continue-form';
import { FacebookButton } from './facebook-button';
import { GoogleButton } from './google-button';

export const AuthFormActionArea: FC = () => {
  return (
    <div className="flex flex-col items-center gap-4 px-4 desktop-sm:gap-6 xl:px-0">
      <div className="flex w-full flex-col items-center gap-2 desktop-sm:gap-3">
        <GoogleOAuthProvider clientId={clientEnv.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
          <GoogleButton />
        </GoogleOAuthProvider>
        <AppleButton />
        <FacebookButton />
      </div>
      <div className="flex w-full items-center justify-center gap-[17px]">
        <Divider />
        <span className="text-center text-body-sm text-secondary">or</span>
        <Divider />
      </div>
      <AuthEmailContinueForm />
    </div>
  );
};
