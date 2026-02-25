import type { Metadata } from 'next';

import { MINI_APPS_METADATA } from '@repo/constants/metadata';
import { MiniAppsHome } from '@/features/mini-apps/mini-apps-home';
import { MINI_APPS_SEARCH_PARAM_KEYS } from '@/features/mini-apps/mini-apps-home/mini-apps-home-body/mini-apps-home-body.constants';

interface AppsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const generateMetadata = async ({
  searchParams,
}: AppsPageProps): Promise<Metadata> => {
  const hasCategory = !!(await searchParams)[
    MINI_APPS_SEARCH_PARAM_KEYS.MINI_APP_CATEGORY_ID
  ];

  return {
    title: MINI_APPS_METADATA.title,
    description: MINI_APPS_METADATA.description,
    alternates: MINI_APPS_METADATA.alternates,
    ...(hasCategory && {
      robots: {
        index: false,
        googleBot: {
          index: false,
        },
      },
    }),
  };
};

const AppsPage = () => {
  return <MiniAppsHome />;
};

export default AppsPage;
