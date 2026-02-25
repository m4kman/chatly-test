'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import Image from 'next/image';
import Link from 'next/link';

import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useRedirectHandler } from '@/hooks/use-redirect-handler';

interface CategoryGridItemProps {
  imageUrl: string;
  imageGenerationCategory: string;
}

export const CategoryGridItem: FC<CategoryGridItemProps> = ({
  imageUrl,
  imageGenerationCategory,
}) => {
  const { getRedirectUrl } = useRedirectHandler();

  const redirectUrl = getRedirectUrl({
    baseRedirectUrl: ABSOLUTE_ROUTES.IMAGE,
    redirectSearchParams: {
      [IMAGE_GEN_SEARCH_PARAMS.CATEGORY]: imageGenerationCategory,
    },
    redirectWithAuth: false,
  });

  return (
    <Link
      href={redirectUrl}
      target="_blank"
      className="group flex flex-col items-center justify-center gap-1"
    >
      <div className="relative h-[168px] w-full tablet:h-32 desktop-sm:h-[210px] desktop:h-[225px] xl:h-[267px]">
        <Image
          src={imageUrl}
          alt={imageGenerationCategory}
          fill
          className="size-full rounded-md object-cover object-center desktop-sm:rounded-lg"
        />
        <div className="absolute top-2 right-2 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
          <Button variant="icon-secondary" size="icon-md" shape="pill">
            <ArrowUpRightIcon className="size-5" />
          </Button>
        </div>
      </div>
      <span className="text-body-xs font-medium text-primary tablet:text-body-sm">
        {imageGenerationCategory}
      </span>
    </Link>
  );
};
