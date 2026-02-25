import type { FC } from 'react';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Button } from '@repo/ui/button';

import { useCarousel } from '@/hooks/use-carousel';
import { ReviewItem } from './review-item';

export const SubscriptionReviews: FC = () => {
  const reviews = useRemoteConfigStoreContext(
    (state) => state.subscriptionPopupReviews
  );
  const { emblaRef, scrollPrev, scrollNext } = useCarousel({
    loop: true,
    align: 'center',
    direction: 'ltr',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
  });

  return (
    <div className="w-full rounded-3xl bg-surface p-8 desktop-sm:p-16">
      <div className="relative w-full">
        <div className="w-full overflow-hidden" ref={emblaRef}>
          <div className="flex w-full items-center">
            {reviews.map((review) => (
              <ReviewItem key={review.id} {...review} />
            ))}
          </div>
        </div>
        <div className="absolute top-[78%] flex w-full translate-y-0 items-center justify-between gap-4 tablet:top-1/2 tablet:-translate-y-1/2">
          <Button variant="icon-ghost" size="icon-sm" onClick={scrollPrev}>
            <ChevronLeftIcon />
          </Button>
          <Button variant="icon-ghost" size="icon-sm" onClick={scrollNext}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
};
