import type { Metadata } from 'next';

import { HISTORY_METADATA } from '@repo/constants/metadata';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
  title: HISTORY_METADATA.title,
  description: HISTORY_METADATA.description,
  alternates: HISTORY_METADATA.alternates,
};

const Page = () => {
  return null;
};

export default Page;
