import type { IMPERSONATE_USER_TYPES } from './impersonate-user.constant';

export type ImpersonateUserType =
  (typeof IMPERSONATE_USER_TYPES)[keyof typeof IMPERSONATE_USER_TYPES];
