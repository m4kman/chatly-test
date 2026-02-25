'use client';

import { ArrowRight } from '@repo/icons/arrow-right';
import { PlusIcon } from '@repo/icons/plus';
import { XIcon } from '@repo/icons/x';

import { Button } from '@repo/ui/button';

import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { SubSuccessFeaturesSection } from './sub-success-features-section';
import { SubSuccessFooterSection } from './sub-success-footer-section';
import { SubSuccessHeader } from './sub-success-header';
import { PlanSummary } from './sub-success-plan-summary';
import { SubSuccessSocialFooter } from './sub-success-social-footer';
import { useSubscriptionSuccessModal } from './use-subscription-success-modal';

export const SubscriptionSuccessModal = () => {
  const {
    handleOpenChange,
    subscriptionSuccessConfig,
    activePlan,
    subscriptionPlansFeatures,
    getFeatureTokens,
    credits,
    isLoading,
    handleAddTeamMembers,
  } = useSubscriptionSuccessModal();

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        showOverlay={false}
        className="inset-0 scrollbar-none flex max-w-none translate-x-0 translate-y-0 flex-col overflow-y-auto rounded-none border-none bg-surface-variant p-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Subscription Success"
          description="Welcome to your new subscription plan"
        />

        <div className="sticky top-0 z-10 flex justify-end px-6 pt-6">
          <DialogClose asChild>
            <Button variant="icon-ghost" size="icon-sm" shape="rect">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </div>

        <div className="flex flex-col items-center px-6 pb-6 tablet:px-20">
          <div className="flex w-full max-w-[567px] flex-col items-center gap-[72px]">
            <div className="flex w-full flex-col items-center gap-12">
              <div className="flex w-full flex-col gap-8">
                <div className="flex flex-col items-center gap-8">
                  <SubSuccessHeader
                    icon={subscriptionSuccessConfig.header.icon}
                    title={subscriptionSuccessConfig.header.title}
                    description={subscriptionSuccessConfig.header.description}
                  />

                  <PlanSummary
                    subscriptionSuccessConfig={subscriptionSuccessConfig}
                    activePlan={activePlan}
                    subscriptionPlansFeatures={subscriptionPlansFeatures}
                    getFeatureTokens={getFeatureTokens}
                    credits={credits}
                    isLoading={isLoading}
                  />

                  <SubSuccessFeaturesSection
                    subscriptionSuccessConfig={subscriptionSuccessConfig}
                  />
                </div>

                <div className="flex w-full flex-col-reverse gap-2.5 tablet:flex-row tablet:items-center">
                  <Button
                    variant="secondary"
                    size="xl"
                    className="flex-1"
                    onClick={handleAddTeamMembers}
                  >
                    <PlusIcon />
                    Add team members
                  </Button>
                  <Button
                    variant="brand"
                    size="xl"
                    className="flex-1 bg-[linear-gradient(0deg,var(--p-color-bg-fill-brand)_0%,var(--p-color-bg-fill-brand)_100%),var(--colors-fill-inverse)] shadow-[0_0_24px_0_#8993FE_inset]"
                    onClick={() => handleOpenChange(false)}
                  >
                    Let&apos;s Get Started
                    <ArrowRight />
                  </Button>
                </div>
              </div>

              <SubSuccessFooterSection
                subscriptionSuccessConfig={subscriptionSuccessConfig}
              />
            </div>

            <SubSuccessSocialFooter
              subscriptionSuccessConfig={subscriptionSuccessConfig}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
