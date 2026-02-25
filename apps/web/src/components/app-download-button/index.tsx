import type { PropsWithClassName } from '@repo/types/common';
import type { MobileAppVariant } from '@repo/types/mobile-app';
import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { getAppDownloadButton } from './app-download-button.utils';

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
    getAppDownloadButton({ variant, iosLink, androidLink });

  if (!shouldShowButton) return null;

  return (
    <Button
      variant="none"
      size="none"
      className={cn(
        'flex w-[216px] items-center justify-start gap-2 rounded-lg border border-secondary bg-fill-tertiary px-3 py-2',
        className
      )}
      onClick={onButtonClick}
    >
      {icon}
      <div className="flex flex-col items-start justify-center">
        <p className="text-label-xs font-medium text-secondary">
          {description}
        </p>
        <p className="text-body-md font-bold text-primary">{title}</p>
      </div>
    </Button>
  );
};
