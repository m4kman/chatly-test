'use client';

import type { LandingPageModel } from '@repo/types/remote-config';
import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { getCDNUrl } from '@repo/utils/cdn';
import { generateId } from '@repo/utils/generate-id';
import Image from 'next/image';
import Link from 'next/link';

import { useModel } from './use-model';

export const LandingPageModelItem: FC<LandingPageModel> = ({
  name,
  chip,
  param,
  description,
  image,
  colSpan = 5,
}) => {
  const { isClient, isTablet, handleModelClick } = useModel(param);

  if (!isClient) return null;
  return (
    <Link
      href={`${ABSOLUTE_ROUTES.CHAT}/${generateId()}?model=${param}`}
      onClick={handleModelClick}
      className="col-span-1 flex flex-col gap-6 rounded-2xl bg-fill p-6 hover:bg-fill-hover"
      style={
        isTablet ? { gridColumn: `span ${colSpan} / span ${colSpan}` } : {}
      }
    >
      <div className="flex justify-between">
        <Image
          src={getCDNUrl(image)}
          alt={name}
          width={48}
          height={48}
          className="rounded-full"
        />

        <ArrowUpRightIcon className="size-5" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <h3 className="text-heading-xs font-bold text-primary laptop:text-heading-sm">
            {name}
          </h3>
          {chip && (
            <span className="text-caption rounded-full bg-fill-secondary px-2 py-0.5 text-primary">
              {chip}
            </span>
          )}
        </div>
        <p className="text-label-sm text-primary laptop:text-body-sm">
          {description}
        </p>
      </div>
    </Link>
  );
};
