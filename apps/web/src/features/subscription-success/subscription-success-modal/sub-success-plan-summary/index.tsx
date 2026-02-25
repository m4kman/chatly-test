'use client';

import type {
  SubscriptionPlansFeatures,
  SubscriptionSuccessConfig,
} from '@repo/types/remote-config';
import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { FC } from 'react';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { cn } from '@repo/ui/cn';
import { WithTooltip } from '@repo/ui/tooltip';
import { Spinner } from '@/components/spinner';

interface PlanSummaryProps {
  activePlan?: SubscriptionPlanItemType;
  subscriptionPlansFeatures: SubscriptionPlansFeatures;
  getFeatureTokens: (
    priceId: string,
    minimumCreditCount?: number
  ) => number | '';
  subscriptionSuccessConfig: SubscriptionSuccessConfig;
  credits: number;
  isLoading: boolean;
}

export const PlanSummary: FC<PlanSummaryProps> = ({
  activePlan,
  subscriptionPlansFeatures,
  getFeatureTokens,
  subscriptionSuccessConfig,
  credits,
  isLoading,
}) => {
  const features = activePlan
    ? (subscriptionPlansFeatures[activePlan.name] ?? [])
    : [];

  const midIndex = Math.ceil(features.length / 2);
  const leftFeatures = features.slice(0, midIndex);
  const rightFeatures = features.slice(midIndex);

  return (
    <div
      className={cn(
        'flex w-full flex-col gap-6 rounded-[40px] bg-fill-brand-secondary p-4'
      )}
    >
      <Accordion type="single" collapsible defaultValue="">
        <AccordionItem
          value="plan"
          className="my-0 rounded-none border-none bg-transparent px-0"
        >
          <AccordionTrigger className="group py-3 pr-2 hover:no-underline">
            <div className="flex items-center gap-6">
              <div className="flex size-11.5 shrink-0 items-center justify-center rounded-full border border-primary bg-surface-variant shadow-xs">
                <div
                  // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                  dangerouslySetInnerHTML={{
                    __html: subscriptionSuccessConfig.planDetails.planIcon,
                  }}
                />
              </div>
              <div className="flex flex-col items-start gap-2">
                <span className="text-label-lg font-medium text-secondary">
                  {activePlan?.name
                    ? `${activePlan.name} Plan Subscribed`
                    : 'Plan Subscribed'}
                </span>
                <div className="flex items-center gap-2 tablet:hidden">
                  <div
                    // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                    dangerouslySetInnerHTML={{
                      __html: subscriptionSuccessConfig.planDetails.creditIcon,
                    }}
                  />
                  <span className="text-label-sm font-medium whitespace-nowrap text-secondary">
                    {isLoading ? <Spinner /> : credits} credits/month
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 tablet:flex">
                <div
                  // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                  dangerouslySetInnerHTML={{
                    __html: subscriptionSuccessConfig.planDetails.creditIcon,
                  }}
                />
                <span className="text-label-sm font-medium whitespace-nowrap text-secondary">
                  {isLoading ? <Spinner /> : credits} credits/month
                </span>
              </div>
              <AccordionTriggerIcon>
                <ChevronDownIcon className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionTriggerIcon>
            </div>
          </AccordionTrigger>

          <AccordionContent className="pt-2 pb-0">
            <div className="flex flex-col gap-4 tablet:flex-row tablet:gap-12">
              <div className="flex flex-1 flex-col gap-4">
                {leftFeatures.map(
                  ({ description, isAvailable, minimumCreditCount }) =>
                    isAvailable ? (
                      <WithTooltip
                        key={description}
                        size="sm"
                        tooltipContentProps={{ className: 'max-w-[250px]' }}
                        content={`${getFeatureTokens(activePlan?.stripePriceId ?? '', minimumCreditCount)}${description}`}
                      >
                        <div className="flex max-w-58.75 items-center gap-2">
                          <div
                            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                            dangerouslySetInnerHTML={{
                              __html:
                                subscriptionSuccessConfig.planDetails
                                  .creditIcon,
                            }}
                          />
                          <p className="truncate text-label-sm font-medium text-primary">
                            {getFeatureTokens(
                              activePlan?.stripePriceId ?? '',
                              minimumCreditCount
                            )}
                            {description}
                          </p>
                        </div>
                      </WithTooltip>
                    ) : null
                )}
              </div>

              <div className="flex flex-1 flex-col gap-4">
                {rightFeatures.map(
                  ({ description, isAvailable, minimumCreditCount }) =>
                    isAvailable ? (
                      <WithTooltip
                        key={description}
                        size="sm"
                        tooltipContentProps={{ className: 'max-w-[250px]' }}
                        content={`${getFeatureTokens(activePlan?.stripePriceId ?? '', minimumCreditCount)}${description}`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                            dangerouslySetInnerHTML={{
                              __html:
                                subscriptionSuccessConfig.planDetails
                                  .creditIcon,
                            }}
                          />
                          <p className="text-label-sm font-medium text-primary">
                            {getFeatureTokens(
                              activePlan?.stripePriceId ?? '',
                              minimumCreditCount
                            )}
                            {description}
                          </p>
                        </div>
                      </WithTooltip>
                    ) : null
                )}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="flex items-center rounded-3xl bg-fill-brand-secondary px-5.5 py-3">
        <p className="text-label-sm text-brand">
          {subscriptionSuccessConfig.planDetails.note}
        </p>
      </div>
    </div>
  );
};
