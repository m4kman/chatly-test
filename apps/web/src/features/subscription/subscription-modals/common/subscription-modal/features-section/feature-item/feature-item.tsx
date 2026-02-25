import type { SubscriptionProModalFeature } from '@repo/types/remote-config';
import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { CrossIcon } from '@repo/icons/cross';

import { QuestionCircleIcon } from '@repo/icons/question-circle-icon';
import { cn } from '@repo/ui/cn';
import { WithTooltip } from '@repo/ui/tooltip';
import { Divider } from '@/components/divider';
import { ImagineTooltip } from '../../imagine-tooltip';

export const FeatureItem: FC<SubscriptionProModalFeature> = ({
  icon,
  description,
  heading,
  isPro,
  hasInfoTooltip,
  tooltipInfo,
}) => {
  return (
    <>
      <div className="flex w-full items-center justify-between gap-3 tablet:justify-center">
        <div className="flex size-full items-start justify-start gap-3">
          {/* eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config */}
          <div dangerouslySetInnerHTML={{ __html: icon }} />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 text-label-md font-medium text-primary">
              <p>{heading}</p>

              {hasInfoTooltip && (
                <WithTooltip
                  content={
                    <ImagineTooltip
                      title={tooltipInfo?.title ?? ''}
                      description={tooltipInfo?.description ?? ''}
                    />
                  }
                  className="bg-surface"
                  tooltipContentProps={{ className: 'bg-surface-inverse' }}
                >
                  <QuestionCircleIcon className="size-4 stroke-[1.2px] text-secondary" />
                </WithTooltip>
              )}
            </div>
            <p className="text-body-xs font-normal text-secondary">
              {description}
            </p>
          </div>
        </div>
        <div
          className={cn(
            'flex h-full w-full max-w-[130px] items-center justify-between',
            {
              'flex-row-reverse': isPro,
            }
          )}
        >
          <div className="flex flex-1 justify-center">
            <CheckIcon className="size-4 stroke-[1.2px] text-success" />
          </div>
          <div className="flex flex-1 justify-center">
            <CrossIcon className="size-4 stroke-[1.2px] text-critical" />
          </div>
        </div>
      </div>
      <Divider className="border-secondary" />
    </>
  );
};
