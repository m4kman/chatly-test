'use client';

import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { RedirectIcon } from '@repo/icons/redirect-icon';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';

import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';

import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { useInsufficientCreditsModal } from './use-insufficient-credits-modal';

export const InsufficientCreditsModal: FC = () => {
  const { isOpen, handleOpenChange, handleGoToChatly } =
    useInsufficientCreditsModal();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-describedby="insufficient-credits-modal"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="flex w-[calc(100%-32px)] max-w-[420px] flex-col items-center gap-8 overflow-clip rounded-[20px] border-none bg-surface px-6 pt-8 pb-6"
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Insufficient Credits"
          description="Your subscription is managed through Chatly. You'll be redirected to view plans and add credits."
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
          <div className="flex items-center rounded-full border border-primary p-3.5">
            <RedirectIcon className="size-8" />
          </div>

          <div className="flex w-full flex-col items-center gap-2 text-center">
            <h2 className="text-heading-md font-normal text-primary">
              Insufficient credits
              <br />
              Redirecting to Chatly
            </h2>
            <p className="text-body-md font-normal text-secondary">
              Your subscription is managed through Chatly.
              <br />
              You&apos;ll be redirected to view plans and add credits.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleGoToChatly}
            className="relative flex h-14 w-full items-center justify-center gap-2.5 overflow-clip rounded-2xl bg-fill-brand text-label-xl font-medium text-white"
          >
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_24px_0px_#89d1fe]" />
            <span className="pointer-events-none absolute top-[15px] left-1/2 h-[179px] w-[446px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(137,209,254,0.45)_0%,transparent_70%)]" />
            <span className="relative z-10 flex items-center gap-2.5">
              Go to Chatly
              <ArrowUpRightIcon className="size-5" />
            </span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
