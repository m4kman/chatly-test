import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

export interface PopularBannerProps {
  text?: string;
}

export const PopularBanner: FC<PropsWithClassName & PopularBannerProps> = ({
  text = 'POPULAR',
  className,
}) => {
  return (
    <div
      className={cn(
        'w-full max-w-[91px] rounded-2xl bg-fill-brand px-3 py-1 text-center',
        className
      )}
    >
      <p className="text-body-sm font-medium text-inverse-fixed">{text}</p>
    </div>
  );
};
