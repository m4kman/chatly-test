'use client';

import type { FC } from 'react';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@repo/ui/dialog';

import { AuthForm } from '@/features/auth/auth-form';
import { useIsOnlyMobile } from '@/hooks/media-query';

import { AuthShowcase } from './auth-showcase';
import { useAuth } from './use-auth';

export const AuthModal: FC = () => {
  const { handleOpenChange } = useAuth();

  const isOnlyMobile = useIsOnlyMobile();

  return (
    <Dialog defaultOpen onOpenChange={handleOpenChange}>
      <DialogTitle />
      <DialogPortal>
        <DialogOverlay className="backdrop-blur-md tablet:[background:linear-gradient(180deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,1)_50%)] dark:[background:linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,1)_50%)]" />

        <DialogContent
          showOverlay={false}
          className="top-auto right-0 bottom-0 left-0 flex h-auto max-h-[85vh] w-screen translate-x-0 translate-y-0 overflow-x-hidden rounded-t-2xl rounded-b-none border-none bg-primary ring-0 tablet:top-[50%] tablet:bottom-auto tablet:left-1/2 tablet:h-auto tablet:max-h-dvh tablet:max-w-[744px] tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:items-center tablet:justify-center tablet:rounded-none tablet:bg-transparent tablet:pt-[181px] desktop-sm:max-w-[1034px] desktop-sm:pt-0"
        >
          <DialogClose
            asChild
            className="absolute top-4 right-4 z-50 ring-0 focus:ring-0 focus:ring-offset-0 active:ring-0 active:ring-offset-0 tablet:top-[152px] tablet:right-[108px] desktop-sm:top-1 desktop-sm:right-1"
          >
            <div className="flex size-8 items-center justify-center">
              <Button
                variant={isOnlyMobile ? 'ghost' : 'on-image'}
                shape="pill"
                size="icon-sm"
                className="flex size-8 items-center justify-center p-2 ring-0 focus:ring-0 focus:ring-offset-0 active:ring-0 active:ring-offset-0 [&>svg]:stroke-[1.5px]"
              >
                <XIcon />
              </Button>
            </div>
          </DialogClose>

          <div className="flex w-full justify-center gap-12 tablet:p-12">
            <AuthShowcase />
            <AuthForm />
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};
