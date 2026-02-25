import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Chip } from '@/components/chip';

interface ModelCardItemProps {
  image: string;
  icon: string;
  name: string;
  description: string;
  chipText?: string;
  modelLink: string;
}

export const ModelCardItem: FC<ModelCardItemProps> = ({
  image,
  icon,
  name,
  description,
  chipText,
  modelLink,
}) => {
  return (
    <Link
      href={modelLink}
      className="mx-2 flex h-[266px] w-[298px] items-end rounded-[10px] bg-cover bg-center bg-no-repeat p-[9.74px] laptop:h-[348px] laptop:w-[447px] laptop:rounded-[15px] laptop:p-[15px] desktop-sm:h-[380px] desktop-sm:w-[488px] desktop-sm:rounded-l-2xl desktop-sm:p-4"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.90) 100%), url(${image})`,
      }}
    >
      <div className="flex flex-col gap-1 laptop:gap-2">
        <div className="flex flex-col items-start gap-2 laptop:gap-[10px] desktop-sm:gap-3">
          <div className="flex items-center gap-1.5 laptop:gap-2">
            <div className="relative size-6 laptop:size-9 desktop-sm:size-10">
              <Image
                src={icon}
                alt={name ?? ''}
                fill
                className="object-contain"
              />
            </div>
            <span className="text-body-lg font-medium text-white laptop:text-heading-sm desktop-sm:text-heading-md">
              {name}
            </span>
          </div>
          {chipText && (
            <Chip.Root size="sm" className="shrink-0 bg-surface">
              {chipText}
            </Chip.Root>
          )}
        </div>
        <p className="text-body-xs font-medium text-white laptop:text-body-md desktop-sm:text-body-lg">
          {description}
        </p>
      </div>
    </Link>
  );
};
