'use client';

import type { FC } from 'react';

import type { CreditPlan } from '../buy-credits-modal.types';
import { FeatureList } from '@repo/constants/features';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { formatCompactNumber } from '@repo/utils/numbers';
import {
  TOPUP_FEATURE_ICONS,
  VARIANT_STYLES,
} from './credit-plan-card.contants';

interface CreditPlanCardProps {
  plan: CreditPlan;
  onBuyNow: (planId: string, tokens: string) => void;
  disabled?: boolean;
}

export const CreditPlanCard: FC<CreditPlanCardProps> = ({
  plan,
  onBuyNow,
  disabled,
}) => {
  const getFeatureTokens = (
    feature: FeatureList,
    minimumCreditCount: number,
    tokens: number
  ) => {
    switch (feature) {
      case FeatureList.AI_CHAT:
        return formatCompactNumber((tokens / (minimumCreditCount ?? 1)) * 6);
      case FeatureList.AI_DOCS:
        return formatCompactNumber(tokens / (minimumCreditCount ?? 1));
      case FeatureList.IMAGE_GENERATION:
        return formatCompactNumber(tokens / (minimumCreditCount ?? 1));
    }
  };
  return (
    <div
      className={cn(
        'relative flex w-full gap-2 rounded-2xl p-3',
        VARIANT_STYLES[plan.variant]
      )}
    >
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1 tablet:flex-row tablet:items-center tablet:gap-2.5">
            <h3 className="text-heading-xs font-semibold text-primary">
              {plan.credits}
            </h3>
            <span
              className={cn(
                'flex h-5 w-fit items-center rounded-lg px-1.5 py-0.5 text-label-sm font-medium',
                {
                  'bg-fill-tertiary': plan.variant === 'default',
                }
              )}
            >
              {plan.rate}
            </span>
          </div>

          <div className="flex flex-col items-end">
            {plan.originalPrice && plan.discountPercent && (
              <div className="flex items-center gap-1">
                <span
                  className={cn(
                    'flex h-5 items-center rounded-lg px-1.5 py-0.5 text-label-sm font-medium',
                    {
                      'bg-fill-tertiary': plan.variant === 'default',
                    }
                  )}
                >
                  -{plan.discountPercent}%
                </span>
                <span className="relative text-label-xl font-semibold text-[#fe016e]">
                  ${plan.originalPrice}
                  <span className="absolute top-1/2 right-0 left-0 h-0.5 rounded-full bg-[#fe016e]" />
                </span>
              </div>
            )}
            <span className="text-heading-xs font-semibold text-primary">
              {plan.price}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-body-xs font-medium text-primary">
            {plan.validity}
          </p>

          <div className="flex flex-col gap-2.5 tablet:flex-row tablet:items-center">
            <div className="flex flex-1 flex-col gap-1">
              {plan.features.map((feature) => {
                const Icon = TOPUP_FEATURE_ICONS[feature.icon];
                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-1.5"
                  >
                    <Icon className="size-4 shrink-0 text-primary" />
                    <span className="text-body-xs text-primary">
                      {getFeatureTokens(
                        feature.feature,
                        feature.minimumCreditCount,
                        Number(plan.tokens)
                      )}
                      {feature.label}{' '}
                      <span className="text-body-xs text-tertiary italic">
                        {feature.secondaryLabel}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>

            <Button
              variant="primary"
              size="lg"
              shape="rect"
              className="w-full px-8 tablet:w-auto"
              disabled={disabled}
              onClick={() => onBuyNow(plan.id, plan.tokens)}
            >
              Buy now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
