import type { SubscriptionSuccessFeaturesItem } from '@repo/types/remote-config';
import type { FC } from 'react';
import { SubSuccessFeatureItemRow } from '../sub-success-feature-item-row';

export const SubSuccessFeatureGrid: FC<{
  features: SubscriptionSuccessFeaturesItem[];
}> = ({ features }) => {
  const mid = Math.ceil(features.length / 2);
  const left = features.slice(0, mid);
  const right = features.slice(mid);

  return (
    <div className="flex flex-col gap-4 px-2 tablet:flex-row tablet:gap-12">
      <div className="flex flex-1 flex-col gap-4">
        {left.map((feature) => (
          <SubSuccessFeatureItemRow key={feature.title} feature={feature} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-4">
        {right.map((feature) => (
          <SubSuccessFeatureItemRow key={feature.title} feature={feature} />
        ))}
      </div>
    </div>
  );
};
