import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import Link from 'next/link';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCountdown } from '@/hooks/use-countdown';
import { useCoupon } from '@/hooks/use-coupon';

interface BannerContentProps {
  text: string;
  tryNowLink?: string;
  promotionText?: string;
}
export const BannerContent: FC<BannerContentProps> = ({
  text,
  tryNowLink,
  promotionText,
}) => {
  const { shouldUseCoupon } = useCoupon();

  const { expires } = useRemoteConfigStoreContext(
    (state) => state.subscriptionPromotionBanner
  );

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const { formattedTime } = useCountdown({ targetDate: expires });

  return (
    <div className="mx-6 flex items-center gap-2">
      {!(shouldUseCoupon && expires && !isSubscriptionActive) && (
        <div className="rounded-[10px] bg-[#EBE5FF80] px-3 py-1 text-label-md font-medium dark:bg-[#1E1C2580]">
          <span className="bg-[linear-gradient(93deg,#EC4899_0.23%,#A855F7_99.15%)] bg-clip-text text-transparent dark:bg-[linear-gradient(93deg,#B91365_0.23%,#A855F7_99.15%)]">
            New
          </span>
        </div>
      )}
      <div className="flex items-center gap-4">
        <p className="text-body-sm text-primary">
          {shouldUseCoupon &&
          expires &&
          promotionText &&
          !isSubscriptionActive
            ? promotionText
            : text}
        </p>
        {tryNowLink && (
          <Link
            href={tryNowLink}
            className="flex items-center gap-[6px] rounded-[10px] border border-primary bg-fill-variant px-3 py-1.5 text-label-md font-medium text-primary shadow-sm"
          >
            Try them out
            <ArrowUpRightIcon className="size-[18px] stroke-[1.2px]" />
          </Link>
        )}
      </div>
      {shouldUseCoupon && expires && !isSubscriptionActive && (
        <div className="flex items-center gap-1">
          <div className="flex size-[34px] flex-col items-center justify-center rounded-[10px] border border-primary bg-fill-secondary-disabled px-1 py-0.5">
            <p className="text-label-sm font-bold text-secondary">
              {formattedTime.days}
            </p>
            <p className="text-[8px] text-tertiary">days</p>
          </div>
          <div className="flex size-[34px] flex-col items-center justify-center rounded-[10px] border border-primary bg-fill-secondary-disabled px-1 py-0.5">
            <p className="text-label-sm font-bold text-secondary">
              {formattedTime.hours}
            </p>
            <p className="text-[8px] text-tertiary">hours</p>
          </div>
          <div className="flex size-[34px] flex-col items-center justify-center rounded-[10px] border border-primary bg-fill-secondary-disabled px-1 py-0.5">
            <p className="text-label-sm font-bold text-secondary">
              {formattedTime.minutes}
            </p>
            <p className="text-[8px] text-tertiary">mins</p>
          </div>
          <div className="flex size-[34px] flex-col items-center justify-center rounded-[10px] border border-primary bg-fill-secondary-disabled px-1 py-0.5">
            <p className="text-label-sm font-bold text-secondary">
              {formattedTime.seconds}
            </p>
            <p className="text-[8px] text-tertiary">secs</p>
          </div>
        </div>
      )}
    </div>
  );
};
