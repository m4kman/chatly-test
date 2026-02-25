import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { Chip } from '@/components/chip';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCountdown } from '@/hooks/use-countdown';
import { useCoupon } from '@/hooks/use-coupon';

export const SubscriptionPromotionBanner: FC = () => {
  const { isEnabled, chips, heading1, heading2, byLine, expires } =
    useRemoteConfigStoreContext((state) => state.subscriptionPromotionBanner);

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const { shouldUseCoupon } = useCoupon();

  const { formattedTime } = useCountdown({ targetDate: expires });

  if (!isEnabled || !shouldUseCoupon || isSubscriptionActive) return null;

  return (
    <div className="relative flex w-full flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-fill-brand-secondary px-4 pt-12 pb-14 tablet:px-14 tablet:py-[72px] laptop:flex-row">
      <div className="flex flex-col items-start gap-2">
        <div className="flex w-full items-center justify-center gap-1 laptop:justify-start">
          {chips.map((chip) => (
            <Chip.Root
              key={chip.text}
              size="md"
              className="cursor-default rounded-full border-none bg-[#BC2179] px-2 py-1 text-label-sm font-semibold text-inverse-fixed hover:bg-[#BC2179]"
            >
              <Chip.StartIcon
                startIcon={
                  <div
                    className="size-3 text-inverse-fixed"
                    // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                    dangerouslySetInnerHTML={{ __html: chip.icon }}
                  />
                }
              />
              {chip.text}
            </Chip.Root>
          ))}
        </div>
        <p className="flex w-full flex-col items-center text-heading-xs font-bold tablet:text-display-xs laptop:items-start laptop:text-heading-2xl">
          <span className="text-center text-[#BC2179] laptop:text-start">
            {heading1}
          </span>
          <span className="text-center text-primary laptop:text-start">
            {heading2}
          </span>
        </p>
        <p className="w-full text-center text-label-md text-tertiary tablet:text-label-xl laptop:text-start">
          {byLine}
        </p>
      </div>
      <div className="flex w-full items-center gap-2 tablet:w-auto">
        <div className="relative flex w-full flex-col items-center gap-1 rounded-3xl border-[1.5px] border-primary bg-primary py-5 tablet:w-32 tablet:py-10">
          <Image
            src={getCDNUrl(
              'images/promotion/valentine-subscription-banner/ribbon.svg'
            )}
            alt="Subscription Promotion Banner"
            width={100}
            height={6}
            className="absolute top-[-11px] hidden h-6 w-full tablet:block"
          />{' '}
          <p className="text-heading-xs font-bold text-secondary tablet:text-heading-2xl">
            {formattedTime.days}
          </p>
          <p className="text-label-sm text-tertiary tablet:text-body-md">
            Days
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-1 rounded-3xl border-[1.5px] border-primary bg-primary py-5 tablet:w-32 tablet:py-10">
          <p className="text-heading-xs font-bold text-secondary tablet:text-heading-2xl">
            {formattedTime.hours}
          </p>
          <p className="text-label-sm text-tertiary tablet:text-body-md">
            Hours
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-1 rounded-3xl border-[1.5px] border-primary bg-primary py-5 tablet:w-32 tablet:py-10">
          <p className="text-heading-xs font-bold text-secondary tablet:text-heading-2xl">
            {formattedTime.minutes}
          </p>
          <p className="text-label-sm text-tertiary tablet:text-body-md">
            Minutes
          </p>
        </div>
        <div className="relative flex w-full flex-col items-center gap-1 rounded-3xl border-[1.5px] border-primary bg-primary py-5 tablet:w-32 tablet:py-10">
          <Image
            src={getCDNUrl(
              'images/promotion/valentine-subscription-banner/leaves.svg'
            )}
            alt="Subscription Promotion Banner"
            width={53}
            height={74}
            className="absolute top-0 right-0 hidden rotate-28 tablet:block"
          />{' '}
          <p className="text-heading-xs font-bold text-secondary tablet:text-heading-2xl">
            {formattedTime.seconds}
          </p>
          <p className="text-label-sm text-tertiary tablet:text-body-md">
            Seconds
          </p>
        </div>
      </div>
      <Image
        src={getCDNUrl(
          'images/promotion/valentine-subscription-banner/flowers.svg'
        )}
        alt="Subscription Promotion Banner"
        width={53}
        height={74}
        className="absolute bottom-0 left-0 rotate-[-28deg]"
      />
      <Image
        src={getCDNUrl(
          'images/promotion/valentine-subscription-banner/flowers.svg'
        )}
        alt="Subscription Promotion Banner"
        width={53}
        height={74}
        className="absolute bottom-0 left-0 rotate-[-28deg]"
      />
      <Image
        src={getCDNUrl(
          'images/promotion/valentine-subscription-banner/gifts.svg'
        )}
        alt="Subscription Promotion Banner"
        width={252}
        height={134}
        className="absolute -bottom-4 left-1/2 h-[100px] w-[176px] -translate-x-1/2 tablet:bottom-0 tablet:h-[134px] tablet:w-[252px]"
      />
      <Image
        src={getCDNUrl(
          'images/promotion/valentine-subscription-banner/banner-flags.svg'
        )}
        alt="Subscription Promotion Banner"
        width={315}
        height={61}
        className="absolute top-0 left-1/2 hidden -translate-x-1/2 tablet:block laptop:left-[60%] laptop:translate-x-0"
      />
      <Image
        src={getCDNUrl(
          'images/promotion/valentine-subscription-banner/star.svg'
        )}
        alt="Subscription Promotion Banner"
        width={24}
        height={27}
        className="absolute top-[24px] right-[10%]"
      />
    </div>
  );
};
