import type { SubscriptionProModalFeature } from '@repo/types/remote-config';
import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { SubscriptionProductType } from '@repo/types/subscription';

import { Divider } from '@/components/divider';
import { LinkButton } from '@/components/link-button';
import { useFeaturesSection } from '@/features/subscription-popup/subscription/subscription-modals/pro-plan-modal/pro-plan-features-section/use-pro-plan-features';

import { FeatureHeader } from './feature-header';
import { FeatureItem } from './feature-item/feature-item';

interface ProPlanFeaturesSectionProps {
  transformedFeatures: SubscriptionProModalFeature[];
  setIsOpen: (isOpen: boolean) => void;
  planType: string;
}

export const FeaturesSection: FC<ProPlanFeaturesSectionProps> = ({
  transformedFeatures,
  setIsOpen,
  planType,
}) => {
  const { handlePricingCtaClick } = useFeaturesSection({ setIsOpen });

  return (
    <div className="flex w-full flex-col justify-between bg-surface-secondary-variant p-4 tablet:rounded-2xl tablet:border tablet:border-primary laptop:max-w-[512px]">
      <div className="flex w-full flex-col gap-3">
        <FeatureHeader planType={planType} />
        <Divider className="border-secondary" />
        <div className="flex w-full flex-col gap-3">
          {transformedFeatures
            .filter((feature) => {
              if (planType === SubscriptionProductType.STARTER) {
                return feature.feature !== 'media';
              }

              return true;
            })
            .map((feature) => {
              return <FeatureItem key={feature.heading} {...feature} />;
            })}
        </div>
      </div>
      <div className="flex w-full items-center pt-[9px] laptop:justify-start">
        <LinkButton
          variant="primary"
          size="sm"
          className="group"
          onClick={() => handlePricingCtaClick(false)}
          endSlot={
            <ArrowUpRightIcon className="size-4 text-primary group-hover:text-secondary" />
          }
        >
          View all plans and features
        </LinkButton>
      </div>
    </div>
  );
};
