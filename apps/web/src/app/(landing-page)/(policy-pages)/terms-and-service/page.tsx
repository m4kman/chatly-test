import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { clientEnv } from '@repo/env/client';
import { permanentRedirect } from 'next/navigation';

const Page = () => {
  permanentRedirect(
    `${clientEnv.NEXT_PUBLIC_CHATLY_HELP_URL}/policies${ABSOLUTE_ROUTES.TERMS_AND_SERVICES}`
  );
};

export default Page;
