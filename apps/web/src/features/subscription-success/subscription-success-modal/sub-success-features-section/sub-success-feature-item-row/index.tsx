import type { SubscriptionSuccessFeaturesItem } from '@repo/types/remote-config';
import type { FC } from 'react';
import { InfoIcon } from '@repo/icons/info';
import { WithTooltip } from '@repo/ui/tooltip';

export const SubSuccessFeatureItemRow: FC<{
  feature: SubscriptionSuccessFeaturesItem;
}> = ({ feature }) => (
  <div className="flex items-center gap-2">
    <div
      // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
      dangerouslySetInnerHTML={{
        __html: feature.icon,
      }}
      className="text-primary [&>svg]:size-[18px] [&>svg]:stroke-[1.5px]"
    />
    <span className="text-label-sm font-medium whitespace-nowrap text-secondary">
      {feature.title}
    </span>
    <WithTooltip content={feature.tooltip} size="sm">
      <InfoIcon className="text-secondary [&>svg]:size-4 [&>svg]:stroke-[1.5px]" />
    </WithTooltip>
  </div>
);
