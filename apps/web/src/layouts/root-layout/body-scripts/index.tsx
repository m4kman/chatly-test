import { clientEnv } from '@repo/env/client';
import { BingScript } from './bing-script';

export const BodyScripts = () => {
  if (clientEnv.NEXT_PUBLIC_IS_DEBUG) return null;
  return <BingScript />;
};
