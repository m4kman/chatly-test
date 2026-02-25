import type { BillingInterval } from '@repo/constants/subscription';
import type {
  DiscountCouponModalDetails,
  DiscountPercentages,
  SubscriptionProModalFeature,
} from '@repo/types/remote-config';
import type { SubscriptionProductType } from '@repo/types/subscription';

import type { Dispatch, FC, SetStateAction } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { cn } from '@repo/ui/cn';
import { Dialog, DialogContent } from '@repo/ui/dialog';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { UpgradePlanSection } from '@/features/subscription-popup/subscription/subscription-modals/common/upgrade-plan-section';
import { useIsLaptop } from '@/hooks/media-query';
import { FeaturesSection } from './features-section';

interface SubscriptionModalProps {
  isOpen: boolean;
  handleOpenChange: (open: boolean) => void;
  selectedInterval: BillingInterval;
  setSelectedInterval: Dispatch<SetStateAction<BillingInterval>>;
  transformedFeatures: SubscriptionProModalFeature[];
  setIsModalOpen: (open: boolean) => void;
  title: string;
  description: string;
  isDailyLimitModal?: boolean;
  planType: SubscriptionProductType;
  discountPercentages: DiscountPercentages;
  discountBadgeValues: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  couponDetails: DiscountCouponModalDetails | null;
}

export const SubscriptionModal: FC<SubscriptionModalProps> = ({
  isOpen,
  handleOpenChange,
  selectedInterval,
  setSelectedInterval,
  transformedFeatures,
  setIsModalOpen,
  title,
  description,
  isDailyLimitModal = false,
  planType,
  discountPercentages,
  discountBadgeValues,
  shouldApplyDiscount = false,
  couponDetails,
}) => {
  const isLaptop = useIsLaptop();

  const { isEnabled, imageDesktop, imageTablet } = useRemoteConfigStoreContext(
    (state) => state.subscriptionGrowthProModal
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="fixed top-auto right-0 bottom-0 left-0 flex h-auto max-h-[94dvh] w-screen max-w-none translate-x-0 translate-y-0 flex-col overflow-auto rounded-t-2xl rounded-br-none rounded-bl-none border-none pt-4 tablet:rounded-t-3xl tablet:p-4 laptop:top-[50%] laptop:left-[50%] laptop:h-fit laptop:w-full laptop:max-w-[1008px] laptop:translate-x-[-50%] laptop:translate-y-[-50%] laptop:rounded-3xl laptop:py-4 laptop:pr-0 laptop:pl-4"
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Subscription Modal"
          description="This is a subscription modal where user can see the subscription options and choose the plan."
        />
        <div
          className={cn(
            'flex h-full w-full flex-col justify-center laptop:flex-row-reverse',
            {
              'flex-col-reverse laptop:flex-row-reverse':
                shouldApplyDiscount && isEnabled,
            }
          )}
        >
          <UpgradePlanSection
            isOpen={isOpen}
            currentlySelectedItem={selectedInterval}
            setCurrentlySelectedItem={setSelectedInterval}
            title={title}
            description={description}
            isDailyLimitModal={isDailyLimitModal}
            planType={planType}
            discountPercentages={discountPercentages}
            shouldApplyDiscount={shouldApplyDiscount}
            discountBadgeValues={discountBadgeValues}
          />
          {!shouldApplyDiscount || !isEnabled ? (
            <FeaturesSection
              transformedFeatures={transformedFeatures}
              setIsOpen={setIsModalOpen}
              planType={planType}
            />
          ) : (
            <div className="relative size-full min-h-[290px] rounded-2xl border-16 border-primary bg-surface p-4 laptop:max-w-[512px]">
              <div className="absolute inset-0 size-full bg-[rgb(var(--border-primary))]">
                <Image
                  src={getCDNUrl(isLaptop ? imageDesktop : imageTablet)}
                  alt="Pro Plan Image"
                  fill
                  className="rounded-2xl object-cover"
                />
              </div>
              <div className="absolute right-7 bottom-0 flex flex-col items-start gap-2">
                <p className="-mb-6 ml-6 text-[30px] font-semibold text-inverse-fixed">
                  Upto
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-[130px] leading-none font-semibold text-inverse-fixed">
                    {couponDetails?.discountPercentage}
                  </p>
                  <div className="flex flex-col items-start">
                    <p className="text-[30px] font-semibold text-inverse-fixed">
                      OFF
                    </p>
                    <p className="text-[40px] font-semibold text-inverse-fixed">
                      %
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
