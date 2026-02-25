'use client';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import * as React from 'react';
import { useIsMounted } from 'usehooks-ts';

import { useIsDesktopSmall } from '@/hooks/media-query';

export const ModelsCtaButton = ({ buttonText }: { buttonText: string }) => {
  const isMounted = useIsMounted();
  const isDesktopSmall = useIsDesktopSmall();

  const size = isMounted() && isDesktopSmall ? 'xl' : 'lg';

  return (
    <Button shape="pill" size={size} variant="primary" asChild>
      <Link href={ABSOLUTE_ROUTES.IMAGE}>{buttonText}</Link>
    </Button>
  );
};
