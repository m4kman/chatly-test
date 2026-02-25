import type { FC } from 'react';
import type { Feature } from '@/types/strapi/cluster-pages/cluster-page-components';
import Image from 'next/image';

import Link from 'next/link';
import { DynamicHeightButton } from '@/features/cluster-pages/common/dynamic-height-button';

import { FEATURE_ITEM_BG_COLORS } from './feature-item.constants';

interface FeatureItemProps extends Feature {
  index: number;
}

export const FeatureItem: FC<FeatureItemProps> = ({
  title,
  subtitle,
  image,
  buttonText,
  buttonUrl,
  index,
}) => {
  return (
    <div
      className={`${FEATURE_ITEM_BG_COLORS[index]} flex w-full flex-col items-start gap-8 rounded-[36px] border border-secondary px-6 py-8 desktop-sm:flex-row desktop-sm:items-center desktop-sm:gap-12 desktop-sm:p-12 xl:px-24`}
    >
      <div className="flex flex-col items-start gap-6">
        <div className="flex flex-col gap-5">
          <h3 className="text-heading-xs font-semibold text-primary desktop-sm:text-heading-lg">
            {title}
          </h3>
          <p className="text-label-md text-secondary desktop-sm:text-label-lg">
            {subtitle}
          </p>
        </div>
        <DynamicHeightButton
          normalSize="lg"
          shape="pill"
          variant="primary"
          mobileScreenSize="md"
        >
          <Link href={buttonUrl}>{buttonText}</Link>
        </DynamicHeightButton>
      </div>
      <div className="relative aspect-295/228 size-full tablet:aspect-343/266 desktop-sm:aspect-656/508">
        <Image src={image.url} alt={title} fill className="object-contain" />
      </div>
    </div>
  );
};
