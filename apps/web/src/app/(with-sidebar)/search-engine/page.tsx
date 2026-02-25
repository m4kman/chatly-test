import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { permanentRedirect } from 'next/navigation';

const Page: FC = () => {
  permanentRedirect(ABSOLUTE_ROUTES.AI_SEARCH_ENGINE);
};

export default Page;
