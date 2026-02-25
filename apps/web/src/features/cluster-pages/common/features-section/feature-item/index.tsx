import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

interface FeatureItemProps {
  title: string;
  description: string;
  image: string;
  shouldShowBgColor?: boolean;
}

export const FeatureItem: FC<FeatureItemProps> = ({
  title,
  description,
  image,
  shouldShowBgColor,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-[1_0_auto] flex-col items-center justify-start gap-6 p-6 tablet:w-[480px] laptop:w-[272px] desktop:w-[378px]',
        {
          'rounded-2xl bg-surface-secondary desktop:px-11 desktop:py-8':
            shouldShowBgColor,
        }
      )}
    >
      <div className="relative size-[120px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="size-full object-contain"
        />
      </div>
      <div className="flex flex-col items-center justify-center gap-4">
        <h3 className="text-center text-heading-xs font-bold text-primary">
          {title}
        </h3>
        <p className="text-center text-body-xs text-secondary tablet:text-body-sm">
          {description}
        </p>
      </div>
    </div>
  );
};
