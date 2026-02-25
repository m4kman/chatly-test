import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';
import Link from 'next/link';

interface GridItemProps {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  media: string;
  reverse: boolean;
  icons?: string[];
}

export const GridItem: FC<GridItemProps> = ({
  title,
  description,
  buttonText,
  buttonUrl,
  media,
  reverse,
  icons,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col-reverse items-center justify-center gap-4 tablet:flex-row tablet:gap-12 desktop:gap-[84px]',
        {
          'tablet:flex-row-reverse': reverse,
        }
      )}
    >
      <div className="flex w-[328px] flex-col items-center justify-center gap-4 tablet:items-start tablet:gap-6 laptop:w-[408px] desktop:w-[460px]">
        <div className="flex flex-col items-start justify-start gap-3">
          <div className="flex gap-2">
            {icons?.map((icon) => (
              <div
                key={icon}
                className="hidden size-10 items-center justify-center rounded-full bg-surface-secondary tablet:flex"
              >
                <div className="relative size-6">
                  <Image
                    src={icon}
                    alt={title}
                    fill
                    className="size-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start justify-start gap-2 tablet:gap-4">
            <h2 className="w-full text-center text-heading-xs font-semibold text-primary tablet:text-left tablet:text-heading-md laptop:text-heading-2xl">
              {title}
            </h2>
            <p className="w-full text-center text-body-sm text-secondary tablet:text-left tablet:text-body-md laptop:text-body-lg">
              {description}
            </p>
          </div>
        </div>
        <Link
          href={buttonUrl ?? ABSOLUTE_ROUTES.ROOT}
          className="flex items-center gap-1 text-fixed"
          prefetch
        >
          <Button
            variant="primary"
            size="lg"
            className="rounded-xl px-[34px] tablet:px-9"
          >
            {buttonText}
          </Button>
        </Link>
      </div>
      <div className="relative h-[268px] w-[343px] overflow-hidden rounded-2xl tablet:h-[244px] tablet:w-[312px] laptop:h-[319px] laptop:w-[408px] desktop:h-[400px] desktop:w-[512px]">
        <Image
          src={media}
          alt={title}
          fill
          className="size-full object-contain"
        />
      </div>
    </div>
  );
};
