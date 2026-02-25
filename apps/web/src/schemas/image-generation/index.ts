import { GenericErrorObjectSchema } from '@repo/types/service';
import { z } from 'zod';

import { AssetSourceMap, ImageGenStatus } from '@/types/image-generation';

export const ImageGenAssetParametersSchema = z.object({
  aspect_ratio: z.array(z.string()).length(1).optional(),
  chat_id: z.array(z.string()).length(1).optional(),
  count: z.array(z.string()).length(1).optional(),
  enhancer_id: z.array(z.string()).length(1).optional(),
  message_id: z.array(z.string()).length(1).optional(),
  prompt: z.array(z.string()).length(1).optional(),
  style_id: z.array(z.string()).length(1).optional(),
  variation: z.array(z.string()).length(1).optional(),
});

export const ImageGenCommonStatusSchema = z.object({
  base_asset_id: z.string().nullable(),
  chat_id: z.string(),
  message_id: z.string(),
  id: z.string(),
  code: z.number(),
  updated_at: z.string(),
  created_at: z.string(),
  parameters: ImageGenAssetParametersSchema,
});

export const ImageGenGenerationURLSchema = z.object({
  generation: z.array(z.string()),
  inputs: z.array(z.string()),
  thumbnail: z.array(z.string()),
  variation: z.array(z.string()),
});

export const ImageGenPendingStatusSchema = ImageGenCommonStatusSchema.extend({
  message: z.enum([ImageGenStatus.PENDING, ImageGenStatus.PROCESSING]),
  source_id: z.literal(''),
});

export type ImageGenPendingStatus = z.infer<typeof ImageGenPendingStatusSchema>;

export const ImageGenErrorStatusSchema = ImageGenCommonStatusSchema.extend({
  message: z.literal(ImageGenStatus.ERROR),
  source_id: z.enum(AssetSourceMap),
  error: GenericErrorObjectSchema,
});

export type ImageGenErrorStatus = z.infer<typeof ImageGenErrorStatusSchema>;

export const ImageGenFinishedStatusSchema = ImageGenCommonStatusSchema.extend({
  message: z.literal(ImageGenStatus.FINISHED),
  url: ImageGenGenerationURLSchema,
  source_id: z.enum(AssetSourceMap),
});

export type ImageGenFinishedStatus = z.infer<
  typeof ImageGenFinishedStatusSchema
>;
