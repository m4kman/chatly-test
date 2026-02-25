import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { CheckIcon } from '@repo/icons/check';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';

import { WithTooltip } from '@repo/ui/tooltip';
import { LinkButton } from '@/components/link-button';
import { Spinner } from '@/components/spinner';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { SubscriptionLimitModalTabs } from '../common/subscription-modal/subscription-limit-modal-tabs';
import { BasicToStandardPricing } from './basic-to-standard-pricing';
import { useBasicToStandardModal } from './use-basic-to-standard-modal';

export const BasicToStandardModal = () => {
  const {
    features,
    handleContinueButtonClick,
    isLoading,
    models,
    activeTab,
    setActiveTab,
    currentSubscriptionItem,
    currentPackage,
    discountPercentages,
    isOpen,
    handleOpenChange,
    handlePricingCtaClick,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useBasicToStandardModal();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-describedby="basic-to-standard-modal"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed top-auto right-0 bottom-0 left-0 flex h-auto max-h-[94vh] w-screen max-w-none translate-x-0 translate-y-0 flex-col overflow-auto rounded-t-2xl rounded-br-none rounded-bl-none border-none bg-surface px-4 pt-12 pb-6 tablet:top-[50%] tablet:left-[50%] tablet:h-max tablet:max-h-none tablet:w-[512px] tablet:max-w-[512px] tablet:translate-x-[-50%] tablet:translate-y-[-50%] tablet:overflow-visible tablet:rounded-3xl tablet:px-0"
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Basic to Standard Upgrade Modal"
          description="This modal informs the user about the benefits of upgrading from Basic to Standard subscription plan."
        />
        <div className="relative flex flex-col items-center justify-center gap-6">
          <div className="absolute top-[-41px] right-[-7px] size-fit tablet:top-[-37px] tablet:right-[12px]">
            <DialogClose
              className="flex items-center justify-center focus:ring-0"
              asChild
            >
              <Button variant="ghost" size="icon-md">
                <XIcon className="size-5" />
              </Button>
            </DialogClose>
          </div>
          <div className="flex w-full flex-col gap-6 tablet:w-[384px]">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center justify-center gap-1 text-center text-wrap">
                <p className="text-heading-sm font-semibold">
                  Go further with Pro AI
                </p>
                <p className="text-center text-body-sm text-secondary">
                  Upgrade to Standard and unlock advanced models for faster,
                  smarter, and more creative chats.
                </p>
              </div>
              <div className="flex items-center justify-center">
                {models.map((model) => (
                  <div
                    key={model}
                    className="ml-[-10px] flex size-16 items-center justify-center rounded-full border border-secondary bg-surface-secondary p-[11.4285px]"
                    // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG model icon from trusted remote config
                    dangerouslySetInnerHTML={{ __html: model }}
                  />
                ))}
              </div>

              <div className="flex flex-col items-center gap-6 rounded-3xl border border-secondary px-4 py-6 tablet:p-6">
                <SubscriptionLimitModalTabs
                  activeTab={activeTab}
                  handleTabChange={setActiveTab}
                  discountPercentages={discountPercentages}
                  isBasicToStandardModal
                />
                <div className="flex w-full flex-col gap-6">
                  <BasicToStandardPricing
                    billingInterval={activeTab}
                    price={currentSubscriptionItem?.price ?? 0}
                    name={currentPackage?.StripePrice.name ?? ''}
                    discountPercentages={discountPercentages}
                  />
                  <div className="flex flex-col gap-2">
                    <p className="text-body-sm font-medium">Plan includes:</p>
                    {features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckIcon className="size-3.5 stroke-[1.2px] text-success" />
                        <div className="text-body-sm font-normal">
                          {feature}
                        </div>
                      </div>
                    ))}
                  </div>
                  <WithTooltip {...organizationOwnerTooltipProps}>
                    <Button
                      shape="pill"
                      variant="brand"
                      className={`relative w-full cursor-pointer overflow-hidden before:absolute before:top-0 before:left-[-40%] before:h-full before:w-[8%] before:transform-[skewX(-20deg)] before:animate-[glareMove_8s_linear_infinite] before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.5)_50%,transparent_100%)] before:content-['']`}
                      size="xl"
                      type="button"
                      onClick={() => handleContinueButtonClick(true)}
                      disabled={isLoading || !isOrganizationOwner}
                    >
                      {isLoading ? (
                        <Spinner className="size-4" />
                      ) : !isOrganizationOwner ? (
                        organizationOwnerButtonText
                      ) : (
                        'Continue'
                      )}
                    </Button>
                  </WithTooltip>
                </div>
              </div>
            </div>
            <LinkButton
              size="sm"
              variant="secondary"
              onClick={() => handlePricingCtaClick(true)}
              className="group"
              endSlot={
                <ArrowUpRightIcon className="stroke-[1.3px] text-tertiary transition-all duration-500 group-hover:text-primary" />
              }
            >
              See all plans and features
            </LinkButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
