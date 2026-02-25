import type { FC } from 'react';
import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';
import Link from 'next/link';

import { Streamdown } from 'streamdown';

import { USE_CASE_CARD_CONSTANTS } from './usecase-card.constants';

interface UsecaseCardProps extends ModelUsecase {
  index: number;
  shouldUseImages: boolean;
}

export const UsecaseCard: FC<UsecaseCardProps> = ({
  index,
  heading,
  description,
  buttonText,
  buttonUrl,
  image,
  video,
  shouldUseImages,
}) => {
  return (
    <div
      id={heading}
      className={cn('flex flex-col justify-between gap-10 laptop:flex-row', {
        'laptop:flex-row-reverse': index % 2,
      })}
    >
      {shouldUseImages ? (
        <div className="relative aspect-488/311 max-h-[311px] w-full max-w-[488px] overflow-hidden laptop:w-[calc(50%-24px)]">
          <Image
            src={image.url}
            alt={heading}
            fill
            className="size-full object-contain"
          />
        </div>
      ) : (
        <video
          className="size-full object-contain laptop:w-[calc(50%-20px)]"
          autoPlay
          loop
          muted
          src={video.url}
        />
      )}

      <div className="flex flex-col items-start gap-8 laptop:w-[calc(50%-20px)]">
        <div className="flex flex-col gap-4">
          <h3 className="text-heading-sm font-semibold text-primary laptop:text-heading-md desktop-sm:text-heading-lg">
            {heading}
          </h3>
          <Streamdown components={USE_CASE_CARD_CONSTANTS}>
            {description}
          </Streamdown>
        </div>
        <Button asChild variant="primary" size="lg" shape="pill">
          <Link href={buttonUrl}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  );
};
