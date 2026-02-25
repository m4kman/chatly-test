import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useMemo } from 'react';

import { FOOTER_SOCIAL_ICONS } from './social-links.constants';

export const useSocialLinks = () => {
  const socialLinks = useRemoteConfigStoreContext((state) => state.socialLinks);

  const footerSocials = useMemo(
    () =>
      socialLinks.map((social) => ({
        ...social,
        icon: FOOTER_SOCIAL_ICONS[social.name],
      })),
    [socialLinks]
  );

  return {
    footerSocials,
  };
};
