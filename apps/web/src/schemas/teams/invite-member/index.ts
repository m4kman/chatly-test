import { z } from 'zod';

export const InviteMemberSchema = z.object({
  emails: z
    .email('Please enter a valid email address to continue.')
    .array()
    .default([]),
});

export type InviteMemberSchemaType = z.infer<typeof InviteMemberSchema>;
