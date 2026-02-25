import type { ExternalLinks } from '@repo/types/remote-config';
import { HelpIcon } from '@repo/icons/help-icon';
import { MailIcon } from '@repo/icons/mail';

export const getSupportLinks = (externalLinks: ExternalLinks) => {
  return [
    {
      label: 'Help Center',
      description:
        'Our team is here to assist you! Whether you have questions.',
      href: externalLinks.HELP_CENTER,
      Icon: HelpIcon,
    },
    {
      label: 'Email us',
      description:
        'Our team is here to assist you! Whether you have questions.',
      href: `mailto:${externalLinks.SUPPORT_EMAIL}`,
      Icon: MailIcon,
    },
  ];
};
