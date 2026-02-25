import type { SubscriptionProductType } from '@repo/types/subscription';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCurrentFeature } from '@repo/utils/url';
import { usePathname } from 'next/navigation';

interface UpgradePlanHeadingProps {
  title: string;
  isDailyLimitModal: boolean;
  description: string;
  planType: SubscriptionProductType;
}

export const UpgradePlanHeading = ({
  title,
  isDailyLimitModal,
  description,
  planType,
}: UpgradePlanHeadingProps) => {
  const pathname = usePathname();
  const { upgradeSection } = useRemoteConfigStoreContext(
    (state) => state.subscriptionStandardModalFeatures
  );

  const feature = getCurrentFeature(pathname);
  const headingParts = upgradeSection.headings[feature];
  const heading = isDailyLimitModal ? (
    <p className="text-heading-sm font-semibold text-primary">
      {headingParts.start}{' '}
      <span className="bg-[linear-gradient(93.33deg,#EC4899_0%,#A855F7_100%)] bg-clip-text text-transparent">
        {headingParts.middle}{' '}
      </span>
      {headingParts.end} with {planType} Plan
    </p>
  ) : (
    <p className="text-heading-sm font-semibold text-primary">{title}</p>
  );
  return (
    <div className="flex w-full flex-col gap-2">
      {heading}
      <p className="text-body-xs font-normal text-secondary">{description}</p>
    </div>
  );
};
