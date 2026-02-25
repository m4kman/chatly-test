import type { UserbackFeedbackType } from "@userback/widget";

export const FEEDBACK_TRIGGER_COUNT = 7;

export const USER_FEEDBACK_TYPE: Record<
  'BUG' | 'GENERAL' | 'FEATURE_REQUEST',
  UserbackFeedbackType
> = {
  BUG: 'bug',
  GENERAL: 'general',
  FEATURE_REQUEST: 'feature_request',
};
