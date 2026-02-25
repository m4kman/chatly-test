import type { FC } from 'react';
import type { MiniAppTabItem } from '@/types/strapi/mini-apps';

import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import Image from 'next/image';
import { LinkButton } from '@/components/link-button';

export const MiniAppTabsSectionItem: FC<MiniAppTabItem> = ({
  title,
  description,
  ctaButtonText,
  ctaButtonUrl,
  image,
}) => {
  return (
    <div className="flex flex-col-reverse gap-6 desktop-sm:flex-row desktop-sm:items-center desktop-sm:gap-16">
      <div className="flex flex-col items-start gap-4 desktop-sm:w-1/2">
        <h3 className="text-heading-xs font-medium text-primary tablet:text-heading-sm">
          {title}
        </h3>
        <p className="text-body-xs text-secondary tablet:text-body-md desktop-sm:text-body-lg">
          {description}
        </p>
        <LinkButton
          href={ctaButtonUrl}
          variant="brand"
          size="md"
          className="hover:cursor-pointer"
          endSlot={<ArrowUpRightIcon className="size-5" />}
        >
          {ctaButtonText}
        </LinkButton>
      </div>
      <div className="relative aspect-486/312 w-full overflow-hidden rounded-2xl desktop-sm:w-1/2">
        <Image src={image.url} alt={title} fill className="object-cover" />
      </div>
    </div>
  );
};
