import type { ExternalLinks } from '@repo/types/remote-config';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { EmailIcon } from '@repo/icons/email';
import { PaperIcon } from '@repo/icons/paper-icon';
import { RefreshIcon } from '@repo/icons/refresh';
import { ShieldCheckIcon } from '@repo/icons/shield-check';

export const getTermsAndConditionsItems = (externalLinks: ExternalLinks) => {
  return [
    {
      id: 1,
      title: 'Terms of use',
      link: `${ABSOLUTE_ROUTES.TERMS_AND_SERVICES}`,
      icon: PaperIcon,
    },
    {
      id: 2,
      title: 'Privacy Policy',
      link: `${ABSOLUTE_ROUTES.PRIVACY_POLICY}`,
      icon: ShieldCheckIcon,
    },
    {
      id: 3,
      title: 'Refund Policy',
      link: `${ABSOLUTE_ROUTES.REFUND_POLICY}`,
      icon: RefreshIcon,
    },
    {
      id: 4,
      title: 'Contact us',
      link: `mailto:${externalLinks.SUPPORT_EMAIL}`,
      icon: EmailIcon,
    },
  ];
};
