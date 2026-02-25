'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface ErrorStatusProps {
  title: string;
  description: string;
  reset?: () => void;
}

export const ErrorStatus: FC<ErrorStatusProps> = ({
  title,
  description,
  reset,
}) => {
  const router = useRouter();

  return (
    <main className="relative">
      <div className="absolute inset-0 h-fit w-full p-4 laptop:px-11">
        <Link
          href={ABSOLUTE_ROUTES.ROOT}
          className="flex items-center gap-2 text-primary"
        >
          <LogoWithText className="h-6 w-20" />
        </Link>
      </div>

      <div className="flex min-h-screen flex-col items-center justify-center gap-11 p-4 laptop:px-11">
        <div className="space-y-4">
          <h1 className="text-center text-heading-xs font-bold text-primary tablet:text-heading-md laptop:text-heading-lg">
            {title}
          </h1>
          <p className="text-center text-body-sm font-normal whitespace-pre-wrap text-secondary tablet:text-body-md laptop:text-heading-xs">
            {description}
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 laptop:flex-row">
          <Button
            variant="primary"
            size="xl"
            className="px-10 py-2.5"
            onClick={() => (reset != null ? reset() : router.refresh())}
          >
            Reload Page
          </Button>
          <Button
            variant="secondary"
            size="xl"
            className="px-10 py-2.5"
            asChild
          >
            <Link href={ABSOLUTE_ROUTES.ROOT}>Take me Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};
