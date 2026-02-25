import type { FeatureList } from '@repo/constants/features';
import { FEATURE_ROUTES } from '@repo/constants/sidebar';
import { getCurrentFeature } from '@repo/utils/url';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

interface UseDynamicMetadataProps {
  feature: FeatureList;
  title: string;
  description: string;
}

export const useDynamicMetadata = ({
  feature,
  title,
  description,
}: UseDynamicMetadataProps) => {
  const pathname = usePathname();

  const setMetadata = (newTitle: string, newDescription: string) => {
    document.title = newTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    metaDescription?.setAttribute('content', newDescription);
  };

  useEffect(() => {
    if (
      !Object.values(FEATURE_ROUTES).some((route) => pathname.startsWith(route))
    ) {
      return;
    }

    const currentFeature = getCurrentFeature(pathname);
    if (currentFeature !== feature) return;

    setMetadata(title, description);
  }, [pathname, feature, title, description]);
};
