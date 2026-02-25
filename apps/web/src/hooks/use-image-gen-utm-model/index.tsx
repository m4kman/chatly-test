import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { useShallow } from 'zustand/shallow';

import { useUtmModel } from '../use-utm-model';

export const useImageGenUtmModel = () => {
  const { utmModel } = useUtmModel();
  const { imageGenModels, imageGenCustomDashboardConfig } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        imageGenModels: state.imageGenModels,
        imageGenCustomDashboardConfig: state.imageGenCustomDashboardConfig,
      }))
    );
  const utmModelValue = useSearchParams().get(SEARCH_PARAM_KEYS.UTM_MODEL);
  const isUtmModelB = utmModelValue?.includes('b_');
  const isUtmModelA = utmModelValue?.includes('a_');

  const imageGenCustomDashboardModel = useMemo(() => {
    return imageGenCustomDashboardConfig.findLast(
      (config) => config.utm_model === utmModel
    );
  }, [imageGenCustomDashboardConfig, utmModel]);

  const imageGenModel = useMemo(() => {
    return imageGenModels.findLast(
      (model) => model.styleId === imageGenCustomDashboardModel?.styleId
    );
  }, [imageGenModels, imageGenCustomDashboardModel]);

  return {
    imageGenModel,
    imageGenCustomDashboardModel,
    isUtmModelB,
    isUtmModelA,
  };
};
