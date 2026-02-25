import type { FC } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { clientEnv } from '@repo/env/client';

import { useCaptcha } from './use-captcha';

export const Captcha: FC = () => {
  const { setToken } = useCaptcha();

  return (
    <div className="absolute inset-0 z-10 m-auto size-fit">
      <Turnstile
        siteKey={clientEnv.NEXT_PUBLIC_CLOUDFLARE_SITE_KEY}
        onSuccess={(tokenArg) => {
          setToken(tokenArg);
        }}
      />
    </div>
  );
};
