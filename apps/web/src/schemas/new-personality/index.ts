import { z } from 'zod';

export const NewPersonalitySchema = z.object({
  name: z.string().min(1, {
    error: 'Name is required',
  }),
  presetName: z.string().optional(),
  occupation: z.string().min(1, {
    error: 'Please tell us what you do',
  }),
  traits: z.string().optional(),
  additionalContext: z.string().optional(),
  personalityLabel: z.string().optional(),
});

export type NewPersonalitySchemaType = z.infer<typeof NewPersonalitySchema>;

export const NewPersonalityKeys = {
  PRESET_NAME: 'presetName',
  NAME: 'name',
  OCCUPATION: 'occupation',
  TRAITS: 'traits',
  ADDITIONAL_CONTEXT: 'additionalContext',
} as const;
