import type {
  IG_MODELS_PAGE_SECTIONS,
  MODELS_PAGE_SECTIONS,
} from '@/constants/seo-pages';
import type { AiModels } from '@/types/strapi/cluster-pages/ai-models';
import type { IgModels } from '@/types/strapi/cluster-pages/ig-models';

type IgModelsSections = Pick<
  IgModels,
  (typeof IG_MODELS_PAGE_SECTIONS)[number]
>;
type AiModelsSections = Pick<AiModels, (typeof MODELS_PAGE_SECTIONS)[number]>;

export interface IgModelsPageResult {
  isImageGenerationModelPage: true;
  extractedSections: IgModelsSections;
  isPropertyMissing: boolean;
}

export interface AiModelsPageResult {
  isImageGenerationModelPage: false;
  extractedSections: AiModelsSections;
  isPropertyMissing: boolean;
}

export type GetModelsPageSectionsReturnType =
  | IgModelsPageResult
  | AiModelsPageResult;

export type ModelsPageContentProps = GetModelsPageSectionsReturnType & {
  clusterPagesFooterBg: string;
};
