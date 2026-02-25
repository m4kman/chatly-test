import type { FC } from 'react';
import type { Feature } from '@/types/strapi/cluster-pages/cluster-page-components';
import Image from 'next/image';

import Link from 'next/link';
import { DynamicHeightButton } from '@/features/cluster-pages/common/dynamic-height-button';

interface GenerateDocsFeatureItemProps extends Feature {
  index: number;
}

export const GenerateDocsFeatureItem: FC<GenerateDocsFeatureItemProps> = ({
  index,
  title,
  subtitle,
  image,
  buttonText,
  buttonUrl,
}) => {
  return (
    <div className="flex size-full flex-col items-start justify-between gap-4 rounded-2xl border-2 bg-surface-variant p-6 tablet:flex-row tablet:items-center desktop-sm:flex-col desktop-sm:items-start desktop-sm:gap-y-8 desktop-sm:p-10 xl:flex-row xl:items-center">
      <div className="flex flex-col items-start gap-5">
        <div className="flex flex-col items-start gap-2">
          <div className="rounded-lg border border-brand-disabled bg-fill-brand/15 p-3 text-body-md font-semibold text-primary">
            {String(index + 1).padStart(2, '0')}
          </div>
          <h3 className="text-body-lg font-semibold desktop-sm:text-heading-sm">
            {title}
          </h3>
          <p className="text-label-sm text-secondary desktop-sm:text-label-md">
            {subtitle}
          </p>
        </div>
        <DynamicHeightButton
          normalSize="lg"
          shape="pill"
          variant="secondary"
          mobileScreenSize="md"
        >
          <Link href={buttonUrl}>{buttonText}</Link>
        </DynamicHeightButton>
      </div>
      <div className="tabelt:max-w-[470px] relative aspect-470/300 size-full tablet:min-w-[350px] xl:min-w-[470px]">
        <Image src={image.url} alt={title} fill className="object-contain" />
      </div>
    </div>
  );
};
