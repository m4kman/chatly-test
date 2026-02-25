import type { Metadata } from 'next';
import type { FC } from 'react';
import { AI_DOCS_METADATA } from '@repo/constants/metadata';

import { AiDocsLayout } from '@/layouts/ai-docs-layout';

export const metadata: Metadata = {
  title: AI_DOCS_METADATA.title,
  description: AI_DOCS_METADATA.description,
  alternates: AI_DOCS_METADATA.alternates,
};

const Layout: FC = () => {
  return <AiDocsLayout />;
};

export default Layout;
