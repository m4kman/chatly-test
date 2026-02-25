import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useMemo } from 'react';

import { FEEDBACK_SOCIAL_LINK_ORDER } from './feedback-dropdown-content.constants';

export const useFeedbackDropdownContent = () => {
  const socialLinks = useRemoteConfigStoreContext((state) => state.socialLinks);

  const feedbackSocials = useMemo(
    () =>
      FEEDBACK_SOCIAL_LINK_ORDER.flatMap((name) => {
        const social = socialLinks.find((s) => s.name === name);
        return social ? [social] : [];
      }),
    [socialLinks]
  );

  return { feedbackSocials };
};
