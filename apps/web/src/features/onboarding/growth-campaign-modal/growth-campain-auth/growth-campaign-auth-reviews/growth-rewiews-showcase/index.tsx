import type { FC } from 'react';
import Marquee from 'react-fast-marquee';

import { AuthShowCaseReviewsBox } from '../auth-showcase-reviews-box';

import { useGrowthReviewsShowcase } from './use-growth-reviews-showcase';

export const GrowthReviewsShowcase: FC = () => {
  const { reviewChunks } = useGrowthReviewsShowcase();
  return (
    <div
      className="dark absolute inset-0 left-1/2 flex h-full w-[200%] rotate-90 flex-col gap-2.5 text-center leading-none whitespace-nowrap"
      style={{
        translate: '-45%',
      }}
    >
      {reviewChunks.map((chunk, index) => (
        // eslint-disable-next-line react/no-array-index-key -- Chunks are derived from slicing static array, index represents chunk position
        <div className="" key={`chunk-${index}`}>
          <Marquee
            autoFill
            speed={5}
            direction={index % 2 === 0 ? 'left' : 'right'}
            className="h-[300px]"
          >
            <div className="flex size-full items-center">
              {chunk.map((data) => (
                <AuthShowCaseReviewsBox
                  key={data.name}
                  {...data}
                  className="-mx-4 -rotate-90"
                />
              ))}
            </div>
          </Marquee>
        </div>
      ))}
    </div>
  );
};
