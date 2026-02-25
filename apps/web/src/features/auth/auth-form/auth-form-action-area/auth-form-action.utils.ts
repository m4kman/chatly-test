import type { SignupChannel } from '@repo/constants/analytic-events/signup';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';

export const onClickWithAnalyticsTriggerWrapper = (
  onClick: () => unknown,
  trigger: SignupChannel
) => {
  sessionStorage.setItem(
    ANALYTICS_SESSION_STORAGE_KEYS.SIGNUP_CHANNEL,
    trigger
  );
  onClick();
};
