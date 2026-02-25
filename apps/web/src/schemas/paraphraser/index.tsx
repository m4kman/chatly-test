import { z } from 'zod';

export const ParaphraserSchema = z.object({
  input: z.string().trim(),
  language: z.string().trim(),
  mode: z.string().trim(),
  tone: z.string().trim(),
  outputLength: z.number().min(1).max(1000),
});

export type ParaphraserSchemaType = z.infer<typeof ParaphraserSchema>;

export const ParaphraserSchemaKeys = {
  INPUT: 'input',
  LANGUAGE: 'language',
  MODE: 'mode',
  TONE: 'tone',
  OUTPUT_LENGTH: 'outputLength',
} as const;
