import z from 'zod';

export const GenericErrorObjectSchema = z.object({
  code: z.number(),
  message: z.string(),
  details: z.array(z.string()).optional().nullable(),
});

export type GenericErrorObject = z.infer<typeof GenericErrorObjectSchema>;
