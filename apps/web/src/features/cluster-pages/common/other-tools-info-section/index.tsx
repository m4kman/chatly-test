'use client';

import type { FC } from 'react';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import Link from 'next/link';

import { Chip } from '@/components/chip';

interface OtherToolsInfoSectionProps {
  title: string;
  items: {
    id: number;
    pageTitle: string;
    pageLink: string;
  }[];
}

export const OtherToolsInfoSection: FC<OtherToolsInfoSectionProps> = ({
  title,
  items,
}) => {
  return (
    <div className="mx-auto flex max-w-[1408px] flex-col items-center justify-center gap-6 px-4 py-16 text-center tablet:px-10 laptop:gap-8 laptop:px-24 laptop:py-16 desktop-sm:p-32">
      <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-xl desktop-sm:text-display-xs">
        {title}
      </h2>
      {!!items?.length && (
        <div className="flex w-full flex-wrap items-center justify-center gap-3 tablet:gap-4">
          {items.map((item) => (
            <Link href={item.pageLink} key={item.id} prefetch>
              <Chip.Root
                className="w-fit rounded-full border-[1.5px] hover:bg-fill-secondary"
                size="lg"
              >
                {item.pageTitle}
                <ChevronRightIcon className="size-[18px] text-secondary" />
              </Chip.Root>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
