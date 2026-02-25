import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

export const FEATURE_ROUTES = {
  [FeatureList.AI_CHAT]: ABSOLUTE_ROUTES.CHAT,
  [FeatureList.IMAGE_GENERATION]: ABSOLUTE_ROUTES.IMAGE,
  [FeatureList.AI_DOCS]: ABSOLUTE_ROUTES.DOCS,
} as const;
