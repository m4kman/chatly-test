import type { Metadata } from 'next';
import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { clientEnv } from '@repo/env/client';
import { Support } from '@/features/support';

export const metadata: Metadata = {
  title: `${clientEnv.NEXT_PUBLIC_BRAND_NAME} | Help & Support Center`,
  description: `Find answers to common questions, explore how ${clientEnv.NEXT_PUBLIC_BRAND_NAME} works, and get support for AI Chat, AI Search, and Image Generation.`,
  alternates: {
    canonical: `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.SUPPORT}`,
  },
};

const SupportPage: FC = () => {
  return <Support />;
};

export default SupportPage;
