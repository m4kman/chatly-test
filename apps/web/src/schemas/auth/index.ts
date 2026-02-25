import { z } from 'zod';

export const EmailSchema = z
  .email('Please enter a valid email address to continue.')
  .trim()
  .min(1, 'Email is required');

export enum AuthSchemaKeys {
  EMAIL = 'email',
}

export const AuthSchema = z.object({
  [AuthSchemaKeys.EMAIL]: EmailSchema,
});

export type AuthSchemaType = z.infer<typeof AuthSchema>;
