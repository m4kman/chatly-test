'use client';

import type { FC } from 'react';
import { Dialog, DialogCloseButton, DialogContent } from '@repo/ui/dialog';

import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { ManageSubscriptionSection } from './subscription';
import { useSubscriptionPopup } from './use-subscription-popup';

export const SubscriptionPopup: FC = () => {
  const { isOpen, handleInteractOutside, handleOpenChange } =
    useSubscriptionPopup();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
        }}
        onInteractOutside={handleInteractOutside}
        className="scrollbar-none flex h-full w-screen max-w-none flex-col items-center justify-start overflow-y-auto rounded-none border-none bg-primary p-0 pb-16"
        data-lenis-prevent
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Manage Subscription"
          description="Manage Subscription"
        />
        <div className="sticky top-0 z-50 flex w-full items-center justify-end bg-primary p-3">
          <DialogCloseButton className="size-10 overflow-hidden rounded-full p-2.75 [&>svg]:size-4.5" />
        </div>
        <ManageSubscriptionSection />
      </DialogContent>
    </Dialog>
  );
};
