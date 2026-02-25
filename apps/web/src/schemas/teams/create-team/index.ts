import { z } from 'zod';

export const CreateTeamSchema = z.object({
  name: z.string().min(1, {
    error: 'Team name is required',
  }),
  description: z.string().optional(),
  icon: z.instanceof(Blob).optional(),
  emails: z.string().array().default([]),
});

export type CreateTeamSchemaType = z.infer<typeof CreateTeamSchema>;

export const CreateTeamKeys = {
  NAME: 'name',
  DESCRIPTION: 'description',
  ICON: 'icon',
  EMAILS: 'emails',
} as const;
