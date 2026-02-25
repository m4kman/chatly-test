import type {
  RevenueCatProduct,
  StripePrice,
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
} from '@repo/types/subscription';
import type { FC } from 'react';
import { FeatureList } from '@repo/constants/features';
import { ArrowRight } from '@repo/icons/arrow-right';
import { CheckIcon } from '@repo/icons/check';
import { CrossIcon } from '@repo/icons/cross';
import { PlusIcon } from '@repo/icons/plus';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import {
  ModelValues,
  PlanComparisonFeatureDetailsKey,
} from '@repo/types/remote-config';
import { getCDNUrl } from '@repo/utils/cdn';
import { formatCompactNumber } from '@repo/utils/numbers';
import Image from 'next/image';

import { Fragment, useMemo } from 'react';

import { useShallow } from 'zustand/shallow';
import { getMonthlyPrice } from '@/utils/subscription';
import { SubscriptionButton } from '../subscription-button';
import { useSubscriptionFeatures } from './use-subscription-features';

interface SubscriptionFeaturesProps {
  plans: SubscriptionPlanItemType[];
  isStripePastDue: boolean;
  subscribedPriceItem: StripePrice | RevenueCatProduct | undefined;
  isPendingPlanChange: boolean;
  pendingPriceItemId: number | null | undefined;
  getOnClickHandler: (
    currentPriceItem: SubscriptionPlanItemType,
    labelWithoutFail: SubscriptionPlanItemLabel
  ) => () => Promise<void>;
  hasExistingRevenueCatSubscription: boolean;
  isTeamPlan: boolean;
}

export const SubscriptionFeatures: FC<SubscriptionFeaturesProps> = ({
  plans,
  isStripePastDue,
  subscribedPriceItem,
  isPendingPlanChange,
  pendingPriceItemId,
  getOnClickHandler,
  hasExistingRevenueCatSubscription,
  isTeamPlan,
}) => {
  const { plansComparison, teamPlansComparison } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      plansComparison: state.plansComparison,
      teamPlansComparison: state.teamPlansComparison,
    }))
  );

  const plansComparisonToUse = useMemo(() => {
    return isTeamPlan ? teamPlansComparison : plansComparison;
  }, [isTeamPlan, teamPlansComparison, plansComparison]);

  const {
    filteredPlans,
    getButtonProps,
    getModels,
    getGenerationsByPriceId,
    filterAvailableArray,
    filterDetailValues,
    filterModelValues,
    getOriginalPlanIndex,
    isUtmPlanBasic,
    freeModels,
    isPlanShowingAllModels,
    togglePlanModels,
    discountPercentages,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useSubscriptionFeatures({
    plans,
    isStripePastDue,
    subscribedPriceItem,
    isPendingPlanChange,
    pendingPriceItemId,
    getOnClickHandler,
    hasExistingRevenueCatSubscription,
  });

  if (filteredPlans.length === 0) return null;

  const totalRows =
    plansComparisonToUse?.reduce((acc, feature) => {
      let rows = 1;
      rows += Object.keys(feature.details).length;
      return acc + rows;
    }, 0) || 0;

  return (
    <div
      className="flex w-full flex-col items-start gap-16 desktop-sm:items-center"
      id="plan-features-comaprison"
    >
      <div className="flex w-full flex-col items-start gap-1 overflow-hidden">
        <h1 className="text-center text-heading-md font-medium text-primary tablet:text-heading-lg">
          Compare Plan Features
        </h1>
        <p className="text-body-sm text-secondary">
          Get access to pro features, advance AI models and more generations
        </p>
      </div>
      <div className="flex w-full items-start justify-start overflow-x-auto">
        <div className="scrollbar-none w-full min-w-[1152px] overflow-x-auto">
          <div
            className="relative grid"
            style={{
              gridTemplateColumns: `230px repeat(${filteredPlans.length}, max-content)`,
              gridTemplateRows: `auto repeat(${totalRows}, auto)`,
              justifyContent: 'space-between',
            }}
          >
            <div className="pb-4 text-left align-top text-label-lg font-normal text-primary">
              Features
            </div>
            {filteredPlans.map((plan) => {
              const buttonProps = getButtonProps(plan);
              return (
                <div
                  key={`${plan.billingInterval}-${plan.name}`}
                  className="pb-4"
                >
                  <div className="flex w-full flex-col items-start justify-start gap-3">
                    <div className="flex flex-col items-start justify-center gap-1">
                      <p className="text-label-lg font-normal text-primary">
                        {plan.name}
                      </p>
                      <p className="text-label-sm font-normal text-secondary">
                        $
                        {getMonthlyPrice({
                          price: plan.price,
                          billingInterval: plan.billingInterval,
                          discountPercentages,
                        })}
                        /month
                      </p>
                    </div>
                    <SubscriptionButton
                      {...buttonProps}
                      hasExistingRevenueCatSubscription={
                        hasExistingRevenueCatSubscription
                      }
                      shape="rect"
                      className="w-fit min-w-32"
                      size="sm"
                      isOrganizationOwner={isOrganizationOwner}
                      organizationOwnerTooltipProps={
                        organizationOwnerTooltipProps
                      }
                      organizationOwnerButtonText={organizationOwnerButtonText}
                    />
                  </div>
                </div>
              );
            })}
            <div className="col-span-full border-b border-primary" />
            {plansComparisonToUse?.map((feature, featureIndex) => (
              <Fragment key={feature.label}>
                <div className="py-4 text-left text-label-lg font-medium text-primary">
                  {featureIndex + 1}. {feature.label}
                </div>
                {filterAvailableArray(feature.available).map(
                  (available, planIndex) => (
                    <div
                      key={`${feature.label}-available-${filteredPlans[planIndex]?.id ?? planIndex}`}
                      className="py-4 text-left"
                    >
                      {}
                      {available.type === 'icon' ? (
                        available.availability ? (
                          <CheckIcon className="size-4 text-primary" />
                        ) : (
                          <CrossIcon className="size-4 text-critical" />
                        )
                      ) : (
                        <p className="text-label-md text-primary">
                          {available.availability}
                        </p>
                      )}
                    </div>
                  )
                )}
                <div className="col-span-full border-b border-primary" />
                {Object.entries(feature.details)

                  .map(([detail, values]) =>
                    detail !==
                    PlanComparisonFeatureDetailsKey.SUPPORTED_MODELS ? (
                      detail ===
                        PlanComparisonFeatureDetailsKey.USAGE_CAPACITY &&
                      feature.minimumCreditCount > 0 ? (
                        <Fragment key={`${feature.label}-${detail}`}>
                          <div className="py-4 text-left text-label-md font-normal text-primary">
                            {detail}
                          </div>
                          {filterDetailValues(values).map(
                            (value: string | string[], planIndex: number) => {
                              const originalIndex =
                                getOriginalPlanIndex(planIndex);

                              return (
                                <div
                                  key={`${feature.label}-${detail}-${filteredPlans[planIndex]?.id ?? planIndex}`}
                                  className="py-4 text-left text-label-md text-primary"
                                >
                                  {value.includes('/') &&
                                    formatCompactNumber(
                                      getGenerationsByPriceId(
                                        plans[originalIndex].stripePriceId,
                                        feature.minimumCreditCount
                                      )
                                    )}
                                  {value}
                                  {value.includes('/') &&
                                    plans[originalIndex].billingInterval.split(
                                      'ly'
                                    )[0]}
                                </div>
                              );
                            }
                          )}
                          <div className="col-span-full border-b border-primary" />
                        </Fragment>
                      ) : (
                        <Fragment key={`${feature.label}-${detail}`}>
                          <div className="py-4 text-left text-label-md font-normal text-primary">
                            {detail}
                          </div>
                          {filterDetailValues(values).map(
                            (value: string | string[], planIndex: number) => (
                              <div
                                key={`${feature.label}-${detail}-${filteredPlans[planIndex]?.id ?? planIndex}`}
                                className="py-4 text-left text-label-md text-primary"
                              >
                                {Array.isArray(value)
                                  ? value.map((v) => (
                                      <div
                                        className="flex flex-col gap-3"
                                        key={v}
                                      >
                                        <p className="text-primary">{v}</p>
                                      </div>
                                    ))
                                  : value}
                              </div>
                            )
                          )}
                          <div className="col-span-full border-b border-primary" />
                        </Fragment>
                      )
                    ) : (
                      <Fragment key={detail}>
                        <div className="py-4 text-left text-label-md font-normal text-primary">
                          {detail}
                        </div>
                        {filterModelValues(values as ModelValues[]).map(
                          (value: ModelValues, planIndex: number) => (
                            <div
                              key={`${feature.label}-${detail}-${filteredPlans[planIndex]?.id ?? planIndex}`}
                              className="py-4 text-left"
                            >
                              {feature.label !== 'Generation Credits' && (
                                <div className="flex h-full flex-col items-start justify-start gap-4">
                                  {getModels(feature.feature, value).map(
                                    (v) => {
                                      return (
                                        <div
                                          className="flex items-center gap-2"
                                          key={v.name}
                                        >
                                          {feature.feature ===
                                          FeatureList.AI_CHAT ? (
                                            <div className="relative size-4 shrink-0 overflow-hidden rounded-full">
                                              <Image
                                                src={getCDNUrl(v.image)}
                                                alt={v.name}
                                                fill
                                                className="object-cover"
                                              />
                                            </div>
                                          ) : (
                                            v.name !== 'Limited' && (
                                              <div
                                                className="text-primary [&>svg]:size-4"
                                                // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                                                dangerouslySetInnerHTML={{
                                                  __html: v.image,
                                                }}
                                              />
                                            )
                                          )}
                                          <p className="text-label-md text-primary">
                                            {v.name}
                                          </p>
                                        </div>
                                      );
                                    }
                                  )}
                                  {feature.feature === FeatureList.AI_CHAT &&
                                    filteredPlans[planIndex] &&
                                    isPlanShowingAllModels(
                                      filteredPlans[planIndex].id
                                    ) &&
                                    freeModels.map((model) => {
                                      return (
                                        <div
                                          className="flex items-center gap-2"
                                          key={model.name}
                                        >
                                          <div className="relative size-4 shrink-0 overflow-hidden rounded-full">
                                            <Image
                                              src={getCDNUrl(model.image)}
                                              alt={model.name}
                                              fill
                                              className="object-cover"
                                            />
                                          </div>

                                          <p className="text-label-md text-primary">
                                            {model.name}
                                          </p>
                                        </div>
                                      );
                                    })}
                                  {feature.feature === FeatureList.AI_CHAT &&
                                    value === ModelValues.Pro &&
                                    filteredPlans[planIndex] &&
                                    !isPlanShowingAllModels(
                                      filteredPlans[planIndex].id
                                    ) && (
                                      <div className="flex items-center gap-2">
                                        <div className="flex size-4 items-center justify-center rounded-full bg-surface-success">
                                          <PlusIcon className="size-3 text-success" />
                                        </div>
                                        {isUtmPlanBasic ? (
                                          <p className="text-label-md text-primary">
                                            Every model in Starter
                                          </p>
                                        ) : (
                                          <button
                                            type="button"
                                            className="text-label-md text-primary underline"
                                            onClick={() =>
                                              togglePlanModels(
                                                filteredPlans[planIndex].id
                                              )
                                            }
                                          >
                                            Plus {freeModels.length} more
                                            lighter models
                                          </button>
                                        )}
                                      </div>
                                    )}
                                  {value === ModelValues.None && (
                                    <p className="align-start h-full text-label-md text-primary">
                                      None
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          )
                        )}
                        <div className="col-span-full border-b border-primary" />
                      </Fragment>
                    )
                  )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="sticky bottom-6 left-1/2 z-50 flex -translate-x-1/2 transform items-center gap-2 rounded-full bg-surface-secondary px-4 py-2 text-sm font-medium text-inverse-fixed shadow-lg backdrop-blur-xs tablet:hidden">
        <span>Swipe to see more</span>
        <ArrowRight className="size-4" />
      </div>
    </div>
  );
};
