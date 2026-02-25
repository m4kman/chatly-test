import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { LeftFeatherIcon } from '@repo/icons/left-feather';
import { RightFeatherIcon } from '@repo/icons/right-feather';
import { cn } from '@repo/ui/cn';

import { AuthShowcaseRatingContent } from './auth-showcase-rating-content';

export const AuthShowcaseRating: FC<PropsWithClassName> = ({ className }) => {
  return (
    <div className={cn('flex gap-8 desktop:w-[307px]', className)}>
      <LeftFeatherIcon className="text-neutral-30" />
      <AuthShowcaseRatingContent />
      <RightFeatherIcon className="text-neutral-30" />
    </div>
  );
};
