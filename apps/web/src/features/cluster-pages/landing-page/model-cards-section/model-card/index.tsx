import type { FC } from 'react';
import type { ModelCard as ModelCardProps } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import Image from 'next/image';

import Link from 'next/link';

export const ModelCard: FC<ModelCardProps> = ({
  link,
  description,
  modelName,
  modelImage,
  linkText,
}) => {
  return (
    <Link
      href={link}
      className="dekstop:p-8 group flex w-full flex-col items-start gap-2 rounded-xl border border-secondary bg-surface-secondary px-4 pt-5 pb-4 shadow-[0_10px_15px_0_#00000008] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_0_#00000014] tablet:w-[320px] laptop:w-[277px] laptop:pt-6 desktop:w-[376px] desktop:gap-4 desktop:rounded-2xl desktop:px-6 desktop:py-8"
    >
      <div className="flex w-full items-start justify-start">
        <div className="relative size-10 overflow-hidden desktop:size-12">
          <Image
            src={modelImage.url}
            alt={modelName}
            fill
            className="object-contain"
          />
        </div>
      </div>
      <div className="flex w-full flex-col items-start justify-between gap-1 desktop:gap-2">
        <h3 className="text-heading-xs font-medium text-primary tablet:text-body-lg desktop:text-heading-md">
          {modelName}
        </h3>
        <p className="text-body-xs text-secondary desktop:text-body-md">
          {description}
        </p>
      </div>
      <div className="flex w-full items-center justify-end gap-1.5 group-hover:text-brand">
        <p className="text-body-md font-medium">{linkText ?? 'Try Now'}</p>
        <ArrowUpRightIcon className="size-6" />
      </div>
    </Link>
  );
};
