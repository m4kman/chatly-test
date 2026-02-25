import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';
import Link from 'next/link';

import { ItemBadge } from './item-badge';

interface BentoGridItemProps extends PropsWithClassName {
  bgImage: string;
  modelIcon: string;
  modelName: string;
  buttonUrl: string;
  description: string;
}

export const BentoGridItem: FC<BentoGridItemProps> = ({
  bgImage,
  modelIcon,
  modelName,
  buttonUrl,
  description,
  className,
}) => (
  <Link
    href={buttonUrl}
    className={cn(
      'group relative overflow-hidden rounded-[10px] transition-transform duration-300 hover:scale-[1.02]',
      className
    )}
  >
    <Image
      src={bgImage}
      alt={modelName}
      fill
      className="object-cover transition-transform duration-300 group-hover:scale-105"
      sizes="(max-width: 768px) 50vw, 33vw"
    />

    <ItemBadge
      icon={modelIcon}
      name={modelName}
      className="absolute bottom-2 left-2 rounded-lg bg-surface-variant p-1.5 text-label-xs text-primary group-hover:hidden"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-tr from-black to-transparent p-4 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
      <div className="flex h-full flex-col items-center justify-center gap-2.5 tablet:gap-4">
        <ItemBadge
          icon={modelIcon}
          name={modelName}
          className="text-body-sm font-medium text-inverse"
        />
        <span className="line-clamp-4 text-center text-label-sm text-inverse-fixed">
          {description}
        </span>
      </div>
    </div>

    <div className="absolute top-2 right-2 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
      <Button variant="icon-secondary" size="icon-sm" shape="pill">
        <ArrowUpRightIcon className="size-5" />
      </Button>
    </div>
  </Link>
);
