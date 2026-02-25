import type { PropsWithClassName } from '@repo/types/common';
import type { MobileAppVariant } from '@repo/types/mobile-app';
import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import { useAppDownloadButton } from './use-app-download-button';

interface AppDownloadButtonProps extends PropsWithClassName {
  variant: MobileAppVariant;
  iosLink: string;
  androidLink: string;
}
export const AppDownloadButton: FC<AppDownloadButtonProps> = ({
  variant,
  className,
  iosLink,
  androidLink,
}) => {
  const { onButtonClick, icon, title, description, shouldShowButton } =
    useAppDownloadButton({ variant, iosLink, androidLink });

  if (!shouldShowButton) return null;

  return (
    <Button
      variant="none"
      size="none"
      className={cn(
        'flex w-fit items-center justify-start gap-1.5 rounded-lg bg-surface-secondary p-2',
        className
      )}
      onClick={onButtonClick}
    >
      {icon}
      <div className="flex flex-col items-start justify-center">
        <p className="text-label-sm text-primary">{description}</p>
        <p className="text-label-sm text-primary">{title}</p>
      </div>
    </Button>
  );
};
