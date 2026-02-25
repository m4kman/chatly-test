'use client';

import type { ButtonVariantProps } from '@repo/ui/button/';
import type { FC, ReactNode } from 'react';
import { Button } from '@repo/ui/button';
import { useIsMounted } from 'usehooks-ts';

import { useIsTablet } from '@/hooks/media-query';

type ButtonSize = ButtonVariantProps['size'];
type ButtonShape = ButtonVariantProps['shape'];
type ButtonVariant = ButtonVariantProps['variant'];

interface DynamicHeightButtonProps {
  mobileScreenSize?: ButtonSize;
  normalSize?: ButtonSize;
  shape?: ButtonShape;
  variant?: ButtonVariant;
  children: ReactNode;
}

export const DynamicHeightButton: FC<DynamicHeightButtonProps> = ({
  mobileScreenSize,
  normalSize,
  shape,
  variant,
  children,
}) => {
  const isMounted = useIsMounted();
  const isTablet = useIsTablet();

  const size = !isMounted() || isTablet ? normalSize : mobileScreenSize;

  return (
    <Button shape={shape} size={size} variant={variant} asChild>
      {children}
    </Button>
  );
};
