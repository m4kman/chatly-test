import type { FC } from 'react';
import type { Feature } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import Link from 'next/link';

interface AiToolsFeatureSectionProps {
  features: Feature[];
}

export const AiToolsFeatureSection: FC<AiToolsFeatureSectionProps> = ({
  features,
}) => {
  if (!features?.length) return null;

  return (
    <div className="flex flex-col items-center gap-20 px-4 py-20 tablet:gap-32 tablet:px-10 laptop:p-24 laptop:py-16 desktop-sm:p-32 desktop:p-32">
      {features.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <div
            key={item.id}
            className={cn(
              'mx-auto flex w-full max-w-[1152px] flex-col-reverse flex-wrap-reverse items-center justify-between gap-4 rounded-xl tablet:gap-16 desktop-sm:flex-row desktop-sm:gap-[84px]',
              {
                'desktop-sm:flex-row-reverse': !isEven,
              }
            )}
          >
            <div className="flex w-full max-w-[345px] flex-1 flex-col items-start justify-center gap-3 tablet:max-w-[460px] tablet:gap-6 desktop-sm:w-1/2 desktop-sm:max-w-none">
              <div className="flex w-full flex-1 flex-col gap-2 tablet:gap-3">
                <h2 className="text-heading-xs font-medium text-primary tablet:text-heading-xl tablet:font-semibold desktop-sm:text-heading-2xl">
                  {item.title}
                </h2>
                <p className="text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg">
                  {item.subtitle}
                </p>
              </div>
              {item.buttonUrl && item.buttonText && (
                <Link href={item.buttonUrl} prefetch>
                  <Button size="lg">{item.buttonText}</Button>
                </Link>
              )}
            </div>
            <div className="relative min-h-[210px] w-full max-w-[345px] flex-1 tablet:min-h-[362px] tablet:max-w-[460px] desktop-sm:w-1/2 desktop-sm:max-w-none">
              <Image
                src={item.image.url}
                alt={item.title}
                fill
                className={cn('rounded-xl object-cover')}
                sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 512px"
                priority={index === 0}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
