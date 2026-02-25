import type { LandingPageFooterItemLink } from '@repo/types/remote-config';
import type { FC } from 'react';
import * as React from 'react';

import { LinkButton } from '@/components/link-button';

interface FooterItemLinkProps {
  data: LandingPageFooterItemLink;
}
export const FooterItemLink: FC<FooterItemLinkProps> = ({ data }) => {
  return (
    <LinkButton
      className="h-fit justify-start p-0 text-start hover:underline"
      size="md"
      href={data.baseUrl}
    >
      {data.title}
    </LinkButton>
  );
};
