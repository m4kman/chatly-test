import type { SubscriptionPopupReviews } from '@repo/types/remote-config';
import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

export const ReviewItem: FC<SubscriptionPopupReviews> = ({
  review,
  image,
  name,
  job,
}) => {
  return (
    <div className="flex size-full shrink-0 flex-col items-center justify-center gap-8 px-4">
      <p className="w-full max-w-[520px] text-center text-heading-sm text-primary tablet:text-heading-md laptop:max-w-[655px]">
        &quot;{review}&quot;
      </p>
      <div className="flex flex-col items-center gap-2 tablet:flex-row">
        <div className="relative size-6 overflow-hidden rounded-full">
          <Image
            src={getCDNUrl(image)}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-center gap-1 tablet:flex-row">
          <p className="text-label-md font-medium text-primary">{name}</p>
          <p className="text-center text-label-sm text-secondary tablet:text-label-md">
            ({job})
          </p>
        </div>
      </div>
    </div>
  );
};
