import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';
import { ImageAdjustmentSchemaKeys } from '@/schemas/image-adjustment';

export const DEFAULT_ADJUSTMENT_VALUES: ImageAdjustmentSchemaType = {
  [ImageAdjustmentSchemaKeys.TINT]: 0,
  [ImageAdjustmentSchemaKeys.SATURATION]: 0,
  [ImageAdjustmentSchemaKeys.SHADOWS]: 0,
  [ImageAdjustmentSchemaKeys.HIGHLIGHTS]: 0,
  [ImageAdjustmentSchemaKeys.EXPOSURE]: 0,
  [ImageAdjustmentSchemaKeys.CONTRAST]: 0,
  [ImageAdjustmentSchemaKeys.TEMPERATURE]: 0,
};
