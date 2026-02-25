import { z } from 'zod';

export const FileObjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  mimetype: z.string(),
  type: z.enum(['image_url', 'file']),
  file_url: z.object({
    url: z.url(),
    meta_data: z.object({
      name: z.string(),
    }),
  }),
});

export const PromptSchema = z.string().trim();
export const FilesSchema = z.array(FileObjectSchema);

export enum PromptBoxSchemaKeys {
  PROMPT = 'prompt',
  FILES = 'files',
}

export const PromptBoxSchema = z.object({
  [PromptBoxSchemaKeys.PROMPT]: PromptSchema,
  [PromptBoxSchemaKeys.FILES]: FilesSchema.optional(),
});

export type PromptBoxSchemaType = z.infer<typeof PromptBoxSchema>;
