import { z } from 'zod';

import { IMPERSONATE_USER_TYPES } from '@/features/impersonate-user/impersonate-user.constant';

export const ImpersonateUserSchema = z.object({
  item: z.string().min(1, {
    error: 'This field is required',
  }),
  type: z.enum([
    IMPERSONATE_USER_TYPES.EMAIL,
    IMPERSONATE_USER_TYPES.USER_ID,
    IMPERSONATE_USER_TYPES.STRIPE_CUSTOMER_ID,
  ]),
});

export type ImpersonateUserSchemaType = z.infer<typeof ImpersonateUserSchema>;

export const ImpersonationUserKeys = {
  ITEM: 'item',
  TYPE: 'type',
} as const;
