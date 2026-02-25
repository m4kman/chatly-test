import type { PropsWithClassName } from '@repo/types/common';
import type { ShowcaseReviewItem } from '@repo/types/remote-config';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';
import * as React from 'react';

import { Rating } from '@/components/rating';

interface AuthShowCaseReviewsBoxProps
  extends PropsWithClassName, ShowcaseReviewItem {}

export const AuthShowCaseReviewsBox: FC<AuthShowCaseReviewsBoxProps> = ({
  reviewTitle,
  ratings,
  comment,
  avatar,
  name,
  jobTitle,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex h-[254px] w-[300px] flex-col items-start gap-4 rounded-2xl bg-surface-secondary p-6',
        className
      )}
    >
      <div className="flex flex-col items-start gap-2">
        <div className="text-body-md font-medium text-primary">
          {reviewTitle}
        </div>
        <Rating total={5} fill={ratings} />
      </div>
      <div className="h-[100px] w-[252px] text-left text-body-sm text-ellipsis whitespace-normal text-secondary">
        {comment}
      </div>
      <div className="flex items-center gap-2">
        <Image
          src={avatar}
          width={24}
          height={24}
          className="rounded-3xl"
          alt={name}
        />
        <div className="flex items-center justify-start">
          <span className="text-body-sm text-primary">{name} - </span>
          <span className="ml-1 text-label-sm text-tertiary">{jobTitle}</span>
        </div>
      </div>
    </div>
  );
};
