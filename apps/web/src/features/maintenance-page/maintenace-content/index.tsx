'use client';

import type { FC } from 'react';
import { LockIcon } from '@repo/icons/lock-icon';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import { useTheme } from 'next-themes';
import Image from 'next/image';

import { Timer } from '@/features/subscription-popup/subscription/subscription-modals/discount-modal/timer';

interface MaintenanceContentProps {
  endTime: string;
}
export const MaintenanceContent: FC<MaintenanceContentProps> = ({
  endTime,
}) => {
  const { resolvedTheme } = useTheme();

  return (
    <div
      className={cn(
        'flex min-h-screen w-full items-center justify-center bg-primary',
        {
          dark: resolvedTheme === 'dark',
        }
      )}
    >
      <div className="absolute top-3 left-3 flex items-center justify-center">
        <LogoWithText className="h-6 w-[98px] text-primary" />
      </div>

      <div className="flex w-[343px] flex-col items-center justify-center gap-8 tablet:w-full tablet:max-w-[608px] tablet:gap-16 tablet:px-4">
        <div className="relative size-32">
          <Image
            src={getCDNUrl('images/app/golden-stars.png')}
            alt="Golden stars"
            fill
            className="object-contain"
          />
        </div>

        <div className="flex w-full flex-col items-center gap-6">
          <div className="flex w-full flex-col items-center gap-4 text-center">
            <h1 className="text-2xl leading-8 font-bold text-primary tablet:text-heading-2xl">
              Chatly is getting an upgrade. We will be back soon.
            </h1>
            <p className="text-sm text-secondary tablet:text-body-md">
              We&apos;re upgrading Chatly for faster, smarter, and more reliable
              conversations, with better memory and improved context.
            </p>
          </div>

          <Timer
            endTime={new Date(endTime)}
            showHours
            containerClassName="size-16 rounded-xl border-2 text-xl font-medium tablet:size-24 tablet:rounded-[20px] tablet:text-heading-md"
            separatorClassName="text-2xl leading-8 tablet:text-heading-sm"
          />
        </div>

        <div className="flex items-start gap-1">
          <LockIcon className="size-5 shrink-0 text-primary" />
          <p className="text-center text-sm font-medium text-primary">
            Your chats and data are safe. Thank you for your patience.
          </p>
        </div>
      </div>
    </div>
  );
};
