'use client';

import type { FC } from 'react';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { BuyCreditsHeader } from './buy-credits-header';
import { CreditPlanCard } from './credit-plan-card';
import { useBuyCreditsModal } from './use-buy-credits-modal';

export const BuyCreditsModal: FC = () => {
  const {
    isOpen,
    isLoading,
    isPurchasing,
    handleOpenChange,
    handleBuyNow,
    creditPlans,
  } = useBuyCreditsModal();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        showOverlay={false}
        className="inset-0 flex max-w-none translate-x-0 translate-y-0 flex-col overflow-y-auto rounded-none border-none bg-surface p-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Buy Credits"
          description="Purchase credits to continue using Chatly"
        />

        <div className="sticky top-0 z-10 flex justify-end px-6 pt-6">
          <DialogClose asChild>
            <Button variant="icon-ghost" size="icon-sm" shape="rect">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </div>

        <div className="flex size-full flex-col items-center overflow-y-auto px-6 pb-6">
          <div className="flex w-full max-w-[625px] flex-col items-center gap-4">
            <BuyCreditsHeader />

            <div className="flex w-full flex-col gap-2.5 pt-8">
              {isLoading
                ? Array.from({ length: 4 }, (_, i) => (
                    <div
                      key={i}
                      className="h-[140px] w-full animate-pulse rounded-2xl bg-surface-secondary"
                    />
                  ))
                : creditPlans.map((plan) => (
                    <CreditPlanCard
                      key={plan.id}
                      plan={plan}
                      onBuyNow={handleBuyNow}
                      disabled={isPurchasing}
                    />
                  ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
