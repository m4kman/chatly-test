import type { FC } from 'react';
import type { ModelCard } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import Image from 'next/image';

import Link from 'next/link';

export const ModelCategoryCardItem: FC<ModelCard> = ({
  modelName,
  description,
  link,
  icon,
  linkText,
}) => {
  return (
    <div className="group flex flex-col items-center gap-4 self-stretch rounded-2xl border border-secondary bg-surface-variant p-5 hover:bg-surface">
      <div className="flex size-[70px] items-center justify-center">
        <div className="relative size-full max-h-[50px] max-w-[50px]">
          <Image
            src={icon.url}
            alt={icon.name ?? ''}
            fill
            className="size-full object-contain"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-between gap-4 text-primary">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-heading-xs font-semibold tablet:text-heading-sm">
            {modelName}
          </p>
          <span className="text-body-sm">{description}</span>
        </div>
        <Button
          asChild
          variant="ghost"
          shape="pill"
          size="lg"
          className="text-label-xl group-hover:bg-fill-secondary tablet:text-heading-xs"
        >
          <Link href={link}>
            {linkText} <ArrowUpRightIcon className="size-6" />
          </Link>
        </Button>
      </div>
    </div>
  );
};
