import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

import { useImageGenLimitMessage } from './use-image-gen-limit-message';

export const ImageGenLimitMessage: FC = () => {
  const {
    shouldShowLimitMessage,
    isYearlyProPlan,
    openLimitModal,
    externalLinks,
  } = useImageGenLimitMessage();

  if (!shouldShowLimitMessage) {
    return null;
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex gap-4 tablet:gap-6">
        <p className="text-body-sm text-primary">
          It seems like you’ve used all your image generation credits.{' '}
          {!isYearlyProPlan
            ? 'Please upgrade your plan to unlock more credits and continue creating more stunning visuals.'
            : "For additional credits or custom limits, please contact our support team. We'll be happy to help."}
        </p>
      </div>
      {!isYearlyProPlan ? (
        <Button
          variant="brand-tonal"
          size="md"
          shape="rect"
          onClick={openLimitModal}
          className="flex w-fit gap-2"
        >
          <span>Upgrade Plan</span>
          <ArrowUpRightIcon className="size-4.5" />
        </Button>
      ) : (
        <Button
          variant="brand-tonal"
          size="md"
          shape="rect"
          className="flex w-fit gap-2"
          asChild
        >
          <Link href={`mailto:${externalLinks.SUPPORT_EMAIL}`} prefetch>
            <span>Get in Touch</span>
            <ArrowUpRightIcon className="size-4.5" />
          </Link>
        </Button>
      )}
    </div>
  );
};
