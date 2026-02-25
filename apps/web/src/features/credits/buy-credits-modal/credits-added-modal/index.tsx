'use client';

import type { FC } from 'react';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { ContinueButton } from './continue-button';
import { CreditBalanceRow } from './credit-balance-row';
import { CreditsAddedHeader } from './credits-added-header';
import { CreditsAllowanceCard } from './credits-allowance-card';
import { useCreditsAddedModal } from './use-credits-added-modal';

export const CreditsAddedModal: FC = () => {
  const {
    isOpen,
    handleOpenChange,
    handleContinue,
    creditsAdded,
    totalCreditsBalance,
    allowanceItems,
  } = useCreditsAddedModal();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-describedby="credits-added-modal"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="flex w-[calc(100%-32px)] max-w-[343px] flex-col items-center gap-8 overflow-clip rounded-[20px] border-none bg-surface px-6 pt-6 pb-6 tablet:max-w-175"
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Credits Added"
          description={`${creditsAdded} credits have been added to your account`}
        />

        <div className="absolute top-6 right-6">
          <DialogClose asChild>
            <Button variant="icon-ghost" size="icon-sm">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          <CreditsAddedHeader creditsAdded={creditsAdded} />

          <div className="flex w-full flex-col gap-6">
            <CreditBalanceRow totalBalance={totalCreditsBalance} />

            <CreditsAllowanceCard
              creditsAdded={creditsAdded}
              items={allowanceItems?.features}
            />
          </div>
        </div>

        <ContinueButton onClick={handleContinue} />
      </DialogContent>
    </Dialog>
  );
};
