import type { FC } from 'react';
import * as React from 'react';

import { Rating } from '@/components/rating';

import { useAuthShowcaseRatingContent } from './use-auth-showcase-rating-content';

export const AuthShowcaseRatingContent: FC = () => {
  const { authShowcaseRatingContentData } = useAuthShowcaseRatingContent();
  return (
    <div className="flex w-full min-w-[155px] flex-col items-center justify-center gap-1">
      <div className="m-0 flex flex-col items-center justify-center p-0 text-primary">
        <p className="text-2xl font-bold">
          {authShowcaseRatingContentData.heading.lineOne}
        </p>
        <p className="text-sm font-medium">
          {authShowcaseRatingContentData.heading.lineTwo}
        </p>
      </div>

      <Rating fill={5} total={5} />

      <div className="flex flex-col items-center justify-center gap-1">
        <div className="text-heading-md font-semibold text-primary">
          {authShowcaseRatingContentData.users} users
        </div>
        <div className="text-sm font-medium text-secondary">
          {authShowcaseRatingContentData.totalRatings} ratings
        </div>
      </div>
    </div>
  );
};
