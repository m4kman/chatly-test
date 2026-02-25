import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';

import { ClaimDiscountButton } from '../common/claim-discount-button';

import { Timer } from './timer';
import { DiscountOfferings } from './timer/discount-offerings';
import { useDiscountModal } from './use-discount-modal';

export const DiscountModal: FC = () => {
  const {
    isOpen,
    discountPercentage,
    coupon,
    handleButtonAnalyticsClick,
    couponCode,
    onDialogOpenChange,
    perDayPrice,
    perDayDiscountedPrice,
    isSubscriptionLoading,
  } = useDiscountModal();

  if (isSubscriptionLoading) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onDialogOpenChange}>
      <DialogContent
        aria-describedby="discount-modal"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-[343px] rounded-3xl border-none bg-primary px-4 pt-12 pb-6 tablet:w-[418px] tablet:px-12"
      >
        <div className="relative flex flex-col items-center justify-center gap-5">
          <div className="absolute -top-5 -right-3 size-fit tablet:-top-8 tablet:-right-9">
            <DialogClose
              className="flex items-center justify-center focus:ring-0"
              asChild
            >
              <Button variant="ghost" size="icon-md">
                <XIcon className="size-5" />
              </Button>
            </DialogClose>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-body-sm font-normal text-primary">
              {discountPercentage !== 50
                ? 'Budget tight? Get additional'
                : 'Still thinking? Get Chatly Pro at'}
            </p>
            <h1 className="bg-[linear-gradient(93.33deg,#EC4899_0%,#A855F7_100%)] bg-clip-text text-heading-2xl font-semibold text-transparent">
              {discountPercentage}% OFF
            </h1>
            <p className="text-center text-body-xs font-medium text-primary">
              {discountPercentage !== 50
                ? '✨This is an early bird and limited time offer✨'
                : 'Don’t miss this one-time chance to upgrade for half the price.'}
            </p>
          </div>
          <Timer minutes={3} />
          <div className="flex max-w-full justify-center py-2">
            <DiscountOfferings discountPercentage={discountPercentage} />
          </div>
          <div className="flex w-full flex-col items-center justify-center gap-2">
            <p className="text-heading-sm font-medium text-primary">
              ${perDayDiscountedPrice}/day{' '}
              <span className="font-normal text-tertiary line-through">
                ${perDayPrice}
              </span>
            </p>
            <p className="text-body-xs font-normal text-secondary">
              Cancel anytime. No hidden fees.
            </p>
          </div>

          <ClaimDiscountButton
            coupon={coupon}
            couponCode={couponCode}
            handleButtonAnalyticsClick={handleButtonAnalyticsClick}
            discountPercentage={discountPercentage}
          />

          <p className="text-center text-body-xs font-normal text-primary">
            Use promo code {coupon} and avail premium{' '}
            {clientEnv.NEXT_PUBLIC_BRAND_NAME} features
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
