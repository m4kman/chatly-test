import type { FC } from 'react';
import type { UseActiveSubscriptionPlanReturn } from '@/features/subscription-popup/subscription/active-subscription-plan/use-active-subscription-plan.types';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import { CurrentStatus } from '@repo/types/subscription';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';

import { Button } from '@repo/ui/button';
import { useState } from 'react';

interface SubscriptionCancelProps {
  activePlanData: UseActiveSubscriptionPlanReturn;
  handleCancelSubscription: () => void;
}

export const SubscriptionCancel: FC<SubscriptionCancelProps> = ({
  activePlanData,
  handleCancelSubscription,
}) => {
  const [isOpen, setIsOpen] = useState<string | undefined>(undefined);

  const getCancelButtonText = () => {
    switch (activePlanData.currentStatus) {
      case CurrentStatus.PENDING_UPGRADE:
        return 'Cancel Upgrade';
      case CurrentStatus.PENDING_DOWNGRADE:
        return 'Cancel Downgrade';
      case CurrentStatus.PENDING_CANCELLATION:
        return 'Cancel Subscription';
      default:
        return 'Cancel Subscription';
    }
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      <p className="text-label-sm font-normal text-secondary">Danger zone</p>
      <Accordion
        type="single"
        collapsible
        value={isOpen}
        onValueChange={setIsOpen}
      >
        <AccordionItem
          value="cancel-subscription"
          className="my-0 rounded-[10px] border border-secondary bg-transparent px-3 py-2"
        >
          <AccordionTrigger className="gap-1.5 py-0">
            <div className="flex flex-1 items-center gap-1.5">
              <p className="flex-1 text-left text-body-sm font-normal text-secondary">
                Manage cancellation
              </p>
            </div>
            <AccordionTriggerIcon>
              <ChevronDownIcon className="size-4.5 text-secondary" />
            </AccordionTriggerIcon>
          </AccordionTrigger>
          <AccordionContent className="pt-4 pb-0">
            <div className="flex w-full flex-wrap items-center gap-4 rounded-[18px] border border-critical bg-surface-critical px-4 py-3">
              <div className="flex flex-1 flex-col gap-1.5">
                <p className="text-body-sm font-normal text-primary">
                  {activePlanData.activePlanName} plan
                </p>
                <p className="text-label-sm font-normal text-tertiary">
                  Until {activePlanData.expiresIn}
                </p>
              </div>
              <Button
                variant="error"
                size="sm"
                onClick={handleCancelSubscription}
                className="shrink-0"
              >
                {getCancelButtonText()}
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
