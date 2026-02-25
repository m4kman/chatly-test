'use client';

import type { NavigateOptions } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import type { FC } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface NavigateProps {
  href: string;
  options?: NavigateOptions;
}

export const Navigate: FC<NavigateProps> = ({ href, options }) => {
  const router = useRouter();

  useEffect(() => {
    router.push(href, options);
  }, [router, href, options]);

  return null;
};
