'use client';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import Link from 'next/link';

import { SocialLinks } from './social-links';

export const FooterBrand = () => {
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );

  return (
    <div className="flex flex-col gap-4">
      <Link
        href={ABSOLUTE_ROUTES.ROOT}
        className="flex items-center gap-1.5 text-white"
        prefetch
      >
        <LogoWithText className="h-8 w-[144px]" />
      </Link>
      <div className="flex items-center gap-1.5 text-body-md text-tertiary">
        <p>A product by</p>
        <Link href={externalLinks.VYRO_AI} target="_blank">
          Vyro AI
        </Link>
      </div>
      <SocialLinks />
    </div>
  );
};
