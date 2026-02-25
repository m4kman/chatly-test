import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

interface FeatureItemProps {
  index: number;
  title: string;
  subtitle: string;
  image: string;
  badgeText: string;
}

export const FeatureItem: FC<FeatureItemProps> = ({
  index,
  title,
  subtitle,
  image,
  badgeText,
}) => {
  return (
    <div
      className={cn(
        'flex max-w-[576px] flex-col gap-6 rounded-2xl border border-secondary bg-surface-variant px-4 pt-8 pb-5 tablet:p-8 laptop:gap-8 desktop-sm:max-w-none desktop-sm:gap-5 desktop-sm:py-8 desktop:px-7 desktop:py-4',
        {
          'desktop-sm:col-span-2 desktop-sm:flex-row-reverse desktop-sm:items-center desktop:py-7':
            index === 0,
        }
      )}
    >
      <div className="w-full rounded-[14px] border border-secondary bg-surface px-4 py-7 tablet:rounded-xl desktop-sm:rounded-2xl">
        <div
          className={cn('relative h-[272px]', {
            'h-[300px] tablet:h-[353px] desktop:h-[399px]': index !== 0,
          })}
        >
          <Image src={image} alt={title} fill className="object-contain" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex w-fit items-center justify-center rounded-full border border-primary bg-surface-brand px-2 py-1 text-body-xs text-brand laptop:px-3 laptop:py-[5px]">
          {badgeText}
        </div>
        <div className="flex flex-col gap-2 tablet:gap-4">
          <h3 className="text-body-md font-medium text-primary tablet:text-heading-sm desktop-sm:text-heading-lg desktop-sm:font-semibold">
            {title}
          </h3>
          <p className="text-body-xs text-secondary tablet:text-body-md">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
