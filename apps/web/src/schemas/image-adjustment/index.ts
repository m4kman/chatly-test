import { z } from 'zod';

export const ImageAdjustmentSchema = z.object({
  TINT: z.number().min(-100).max(100).prefault(0),
  SATURATION: z.number().min(-100).max(100).prefault(0),
  SHADOWS: z.number().min(-100).max(100).prefault(0),
  HIGHLIGHTS: z.number().min(-100).max(100).prefault(0),
  EXPOSURE: z.number().min(-100).max(100).prefault(0),
  CONTRAST: z.number().min(-100).max(100).prefault(0),
  TEMPERATURE: z.number().min(-100).max(100).prefault(0),
});

export type ImageAdjustmentSchemaType = z.infer<typeof ImageAdjustmentSchema>;

export const ImageAdjustmentSchemaKeys = {
  TINT: 'TINT',
  SATURATION: 'SATURATION',
  SHADOWS: 'SHADOWS',
  HIGHLIGHTS: 'HIGHLIGHTS',
  EXPOSURE: 'EXPOSURE',
  CONTRAST: 'CONTRAST',
  TEMPERATURE: 'TEMPERATURE',
} as const;
