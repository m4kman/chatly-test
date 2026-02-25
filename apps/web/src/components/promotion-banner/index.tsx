'use client';

import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { CrossIcon } from '@repo/icons/cross';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { usePromotionBanner } from './use-promotion-banner';

export const PromotionBanner: FC<PropsWithClassName> = ({ className }) => {
  const {
    shouldShowPromotionBanner,
    onClose,
    handleUpgrade,
    title,
    description,
    buttonText,
    image,
    shouldUseCoupon,
  } = usePromotionBanner();

  if (!shouldShowPromotionBanner || !shouldUseCoupon) return null;

  return (
    <div
      className={cn(
        'absolute bottom-[150px] left-1/2 mt-4 flex w-full max-w-[343px] -translate-x-1/2 flex-col items-center gap-3 rounded-3xl border border-primary bg-surface p-3 shadow-sm tablet:top-0 tablet:max-h-[140px] tablet:max-w-[448px] tablet:items-start',
        className
      )}
    >
      <div className="flex h-full items-center gap-3">
        <div className="relative flex size-[108px] shrink-0 items-start justify-start overflow-hidden rounded-2xl">
          <Image
            src={getCDNUrl(image)}
            alt="Holiday promotion"
            fill
            className="overflow-hidden object-cover object-top"
          />
        </div>

        <div className="flex h-full min-w-0 flex-1 flex-col items-center gap-4">
          <div className="flex flex-col gap-1">
            <h4 className="text-body-md font-semibold text-primary">{title}</h4>
            <p className="text-label-sm text-secondary">{description}</p>
          </div>

          <div className="hidden w-full items-center justify-between tablet:flex">
            <Button
              variant="none"
              size="none"
              shape="pill"
              onClick={handleUpgrade}
              className="hidden h-10 bg-[radial-gradient(31.94%_261.02%_at_50%_50%,#E31EB2_0%,#C11A8C_50%,#AF127D_100%)] px-6 pb-[5px] text-label-sm font-semibold text-inverse-fixed shadow-[0_12px_24px_0_rgba(255,80,232,0.15),0_6px_12px_0_rgba(255,0,212,0.16),0_-4px_0_0_#6B0C47_inset] hover:opacity-90 tablet:block"
            >
              {buttonText}
            </Button>
          </div>
        </div>

        <Button
          variant="secondary"
          size="icon-xs"
          shape="pill"
          onClick={onClose}
          className="absolute -top-3 -right-3"
          aria-label="Close promotion banner"
        >
          <CrossIcon className="size-3" />
        </Button>
      </div>
      <Button
        variant="none"
        size="none"
        shape="pill"
        onClick={handleUpgrade}
        className="h-10 w-full bg-[radial-gradient(31.94%_261.02%_at_50%_50%,#E31EB2_0%,#C11A8C_50%,#AF127D_100%)] px-3 text-label-sm font-semibold text-inverse-fixed shadow-[0_12px_24px_0_rgba(255,80,232,0.15),0_6px_12px_0_rgba(255,0,212,0.16),0_-4px_0_0_#6B0C47_inset] hover:opacity-90 tablet:hidden"
      >
        {buttonText}
      </Button>
    </div>
  );
};
