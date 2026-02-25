import type { Metadata } from 'next';
import type { FC } from 'react';
import { IMAGE_GEN_METADATA } from '@repo/constants/metadata';

import { ImageGenerationLayout } from '@/layouts/image-generation-layout';

export const metadata: Metadata = {
  title: IMAGE_GEN_METADATA.title,
  description: IMAGE_GEN_METADATA.description,
  alternates: IMAGE_GEN_METADATA.alternates,
};

const Layout: FC = () => {
  return <ImageGenerationLayout />;
};

export default Layout;
