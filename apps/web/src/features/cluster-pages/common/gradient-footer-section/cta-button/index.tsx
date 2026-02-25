'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { useIsMounted } from 'usehooks-ts';

import { useIsTablet } from '@/hooks/media-query';

interface CTAButtonProps {
  buttonText: string;
}

export const CTAButton: FC<CTAButtonProps> = ({ buttonText }) => {
  const isMounted = useIsMounted();
  const isTablet = useIsTablet();

  const size = isMounted() && isTablet ? 'xl' : 'lg';

  return (
    <Button shape="pill" size={size} variant="primary" asChild>
      <Link href={ABSOLUTE_ROUTES.ROOT}>{buttonText}</Link>
    </Button>
  );
};
