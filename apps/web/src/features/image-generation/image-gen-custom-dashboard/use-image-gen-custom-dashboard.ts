import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useEffect, useMemo, useState } from 'react';

import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useImageGenUtmModel } from '@/hooks/use-image-gen-utm-model';

export const useImageGenCustomDashboard = () => {
  const customDashboardConfig = useRemoteConfigStoreContext(
    (state) => state.imageGenCustomDashboardConfig
  );
  const { currentModelInfo } = useCurrentPageModels();
  const { imageGenModel } = useImageGenUtmModel();
  const { setCurrentImageGenModel } = useImageGenConfigContext();
  const selectedCustomDashboardConfig = useMemo(
    () =>
      customDashboardConfig.find(
        (config) =>
          config.styleId ===
          String('styleId' in currentModelInfo ? currentModelInfo.styleId : '')
      ),
    [currentModelInfo, customDashboardConfig]
  );

  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    setCurrentImageGenModel(imageGenModel!);
  }, [imageGenModel, setCurrentImageGenModel]);

  return {
    selectedCustomDashboardConfig,
    selectedPresetIndex,
    setSelectedPresetIndex,
  };
};
