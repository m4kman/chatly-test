import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';

import { CustomLink } from '@/components/custom-link';

interface VisitCTAProps {
  href: string;
}

export const VisitCTA: FC<VisitCTAProps> = ({ href }) => {
  return (
    <CustomLink
      href={href}
      className="flex items-center gap-1.5 px-3 py-2 text-primary"
      target="_blank"
      onClick={(e) => e.stopPropagation()}
    >
      <span className="text-label-md">Visit</span>
      <ArrowUpRightIcon className="size-4" />
    </CustomLink>
  );
};
