import { ModelCategory } from '@repo/types/remote-config';

export const CATEGORY_ORDER = [
  ModelCategory.INSTANT,
  ModelCategory.PRO,
  ModelCategory.LEGACY,
] as const;
