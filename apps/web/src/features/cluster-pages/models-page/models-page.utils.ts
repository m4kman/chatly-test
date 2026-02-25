import type { GetModelsPageSectionsReturnType } from './models-page.types';
import type { AiModels } from '@/types/strapi/cluster-pages/ai-models';

import type { IgModels } from '@/types/strapi/cluster-pages/ig-models';
import { extractRequiredFields } from '@repo/utils/object';
import { notFound } from 'next/navigation';

import {
  IG_MODELS_PAGE_SECTIONS,
  MODELS_PAGE_SECTIONS,
} from '@/constants/seo-pages';

interface GetModelsPageSectionsParams {
  isImageGenerationModelPage: boolean;
  template: AiModels | IgModels;
}

export const getModelsPageSections = ({
  template,
  isImageGenerationModelPage,
}: GetModelsPageSectionsParams): GetModelsPageSectionsReturnType => {
  if (!template) {
    return notFound();
  }

  if (isImageGenerationModelPage) {
    const [extractedSections, isPropertyMissing] = extractRequiredFields(
      template as IgModels,
      IG_MODELS_PAGE_SECTIONS
    );

    return {
      isImageGenerationModelPage: true,
      isPropertyMissing,
      extractedSections,
    };
  }

  const [extractedSections, isPropertyMissing] = extractRequiredFields(
    template as AiModels,
    MODELS_PAGE_SECTIONS
  );

  return {
    isImageGenerationModelPage: false,
    isPropertyMissing,
    extractedSections,
  };
};
