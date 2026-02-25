import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import Script from 'next/script';

interface ChurnkeyInitializerProps {
  hasSharedStripe: boolean;
}
export const ChurnkeyInitializer: FC<ChurnkeyInitializerProps> = ({
  hasSharedStripe,
}) => {
  return (
    <Script
      async
      type="text/javascript"
      id="churnkey-script"
      strategy="afterInteractive"
      src={`https://assets.churnkey.co/js/app.js?appId=${hasSharedStripe ? clientEnv.NEXT_PUBLIC_IMAGINE_CHURNKEY_APP_ID : clientEnv.NEXT_PUBLIC_CHATLY_CHURNKEY_APP_ID}`}
    />
  );
};
