'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type {
  ImageGenAspectRatioItem,
  ImageGenModelItem,
} from '@repo/types/remote-config';
import type { FC } from 'react';
import type { ImageGenConfigContextState } from './image-gen-config-context.types';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useShallow } from 'zustand/shallow';
import { useImageGenUtmModel } from '@/hooks/use-image-gen-utm-model';

import { useUtmModel } from '@/hooks/use-utm-model';
import {
  getCurrentImageGenAspectRatios,
  getDefaultImageGenModel,
} from './image-gen-config-context.utils';

const ImageGenConfigContext = createContext<
  ImageGenConfigContextState | undefined
>(undefined);

export const ImageGenConfigProvider: FC<PropsWithChildren> = ({ children }) => {
  const [spotlight, setSpotlight] = useState(false);
  const { isUtmModelFlow } = useUtmModel();
  const { imageGenModel } = useImageGenUtmModel();
  const [currentImageGenMessageId, setCurrentImageGenMessageId] =
    useState<string>('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const { imageGenModels, imageGenAspectRatios } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      imageGenModels: state.imageGenModels,
      imageGenAspectRatios: state.imageGenAspectRatios,
    }))
  );

  const getModelNameByStyleIdForAnalytics = useCallback(
    (styleId: string) => {
      const imageGenModelsForAnalytics = imageGenModels.filter(
        (model) => model.name !== 'Auto'
      );
      return (
        imageGenModelsForAnalytics.find((model) => model.styleId === styleId)
          ?.name ?? ''
      );
    },
    [imageGenModels]
  );

  const searchParams = useSearchParams();
  const searchParamsModel = searchParams.get(SEARCH_PARAM_KEYS.MODEL);
  const pathname = usePathname();

  const defaultModel = useMemo(() => {
    if (pathname.includes(ABSOLUTE_ROUTES.IMAGE)) {
      if (searchParamsModel) {
        const model = imageGenModels.findLast(
          (m) => m.styleId === searchParamsModel
        );
        if (model) {
          return model;
        }
      }

      if (isUtmModelFlow) {
        return imageGenModel ?? imageGenModels[0];
      }
    }

    return getDefaultImageGenModel(imageGenModels);
  }, [
    imageGenModels,
    searchParamsModel,
    isUtmModelFlow,
    imageGenModel,
    pathname,
  ]);

  const autoModel = useMemo(
    () => imageGenModels.find((model) => model.creditCount === 0),
    [imageGenModels]
  );

  const [currentImageGenModel, setCurrentImageGenModel] =
    useState<ImageGenModelItem>(defaultModel);

  useEffect(() => {
    if (searchParamsModel) setCurrentImageGenModel(defaultModel);
  }, [defaultModel, searchParamsModel]);

  const { aspectRatiosList, defaultAspectRatio } = useMemo(
    () =>
      getCurrentImageGenAspectRatios(
        currentImageGenModel,
        imageGenAspectRatios
      ),
    [currentImageGenModel, imageGenAspectRatios]
  );

  const [currentAspectRatio, setCurrentAspectRatio] =
    useState<ImageGenAspectRatioItem>(defaultAspectRatio);

  const value = useMemo(
    () => ({
      spotlight,
      setSpotlight,
      autoModel,
      settingsOpen,
      setSettingsOpen,
      currentImageGenMessageId,
      setCurrentImageGenMessageId,
      currentAspectRatio,
      setCurrentAspectRatio,
      currentImageGenModel,
      setCurrentImageGenModel,
      aspectRatiosList,
      getModelNameByStyleIdForAnalytics,
    }),
    [
      spotlight,
      settingsOpen,
      autoModel,
      currentImageGenMessageId,
      currentAspectRatio,
      currentImageGenModel,
      aspectRatiosList,
      getModelNameByStyleIdForAnalytics,
    ]
  );

  return (
    <ImageGenConfigContext value={value}>{children}</ImageGenConfigContext>
  );
};

export const useImageGenConfigContext = () => {
  const context = use(ImageGenConfigContext);
  if (context === undefined) {
    throw new Error(
      'useImageGenConfigContext must be used within a ImageGenConfigContext'
    );
  }
  return context;
};
