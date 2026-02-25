import Link from 'next/link';

import { useSocialLinks } from './use-social-links';

export const SocialLinks = () => {
  const { footerSocials } = useSocialLinks();

  return (
    <div className="flex items-center gap-2">
      {footerSocials.map((social) => (
        <Link key={social.name} href={social.link} target="_blank">
          <social.icon className="h-7 w-7 text-primary" />
        </Link>
      ))}
    </div>
  );
};
