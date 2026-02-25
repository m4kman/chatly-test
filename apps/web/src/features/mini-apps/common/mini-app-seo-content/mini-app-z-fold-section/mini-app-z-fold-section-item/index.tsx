'use client';

import type { FC } from 'react';
import type { MiniAppZFoldItem } from '@/types/strapi/mini-apps';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import Link from 'next/link';
import { Streamdown } from 'streamdown';
import { DynamicHeightButton } from '@/features/cluster-pages/common/dynamic-height-button';

import { MINI_APP_Z_FOLD_SECTION_ITEM_MARKDOWN_COMPONENTS } from './mini-app-z-fold-section-item.constant';

interface MiniAppZFoldSectionItemProps extends MiniAppZFoldItem {
  isEven: boolean;
}

export const MiniAppZFoldSectionItem: FC<MiniAppZFoldSectionItemProps> = ({
  isEven,
  title,
  description,
  image,
  buttonText,
  buttonUrl,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col-reverse items-center justify-between gap-4 tablet:gap-x-16 tablet:gap-y-8 laptop:flex-row',
        {
          'laptop:flex-row-reverse': isEven,
        }
      )}
    >
      <div className="flex w-full flex-col items-start gap-3 tablet:gap-6 laptop:w-1/2">
        <div className="flex w-full flex-col gap-2 tablet:gap-3">
          <h2 className="text-heading-xs font-semibold text-primary tablet:text-heading-lg laptop:text-heading-xl">
            {title}
          </h2>
          <Streamdown
            components={MINI_APP_Z_FOLD_SECTION_ITEM_MARKDOWN_COMPONENTS}
          >
            {description}
          </Streamdown>
        </div>
        <DynamicHeightButton
          variant="primary"
          normalSize="lg"
          mobileScreenSize="md"
          shape="rect"
        >
          <Link href={buttonUrl}>{buttonText}</Link>
        </DynamicHeightButton>
      </div>
      <div className="relative aspect-486/312 w-full overflow-hidden rounded-2xl laptop:w-1/2">
        <Image src={image.url} alt={title} fill className="object-cover" />
      </div>
    </div>
  );
};
