import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { RatingStarIcon } from '@repo/icons/rating-star';
import { cn } from '@repo/ui/cn';
import * as React from 'react';

interface RatingProps extends PropsWithClassName {
  fill: number;
  total: number;
}

export const Rating: FC<RatingProps> = ({ fill = 5, total = 5, className }) => {
  return (
    <div className={cn('flex items-center justify-center', className)}>
      {Array.from({ length: total }).map((_, index) => (
        <RatingStarIcon
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className={`${index < fill ? 'text-[#FFA719]' : 'text-[#D6D6D6]'}`}
        />
      ))}
    </div>
  );
};
