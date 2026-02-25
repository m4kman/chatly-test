import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { isLandingPageRoute } from '@repo/utils/url';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

export const useImageGenPresets = () => {
  const imageGenPresets = useRemoteConfigStoreContext(
    (state) => state.imageGenPresets
  );

  const pathname = usePathname();

  const filteredImageGenPresets = useMemo(() => {
    const isLandingPage = isLandingPageRoute(pathname);

    if (isLandingPage) {
      return imageGenPresets.filter((preset) => !preset.isPro);
    }
    return imageGenPresets;
  }, [imageGenPresets, pathname]);

  return {
    filteredImageGenPresets,
  };
};
