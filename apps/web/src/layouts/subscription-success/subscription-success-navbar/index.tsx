import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoWithText } from '@repo/icons/logo-with-text';
import Link from 'next/link';

export const SubscriptionSuccessTopBar: FC = () => {
  return (
    <div className="relative inset-0 h-fit w-full p-4 laptop:px-11">
      <Link
        href={ABSOLUTE_ROUTES.ROOT}
        className="flex items-center gap-3 text-primary"
      >
        <LogoWithText className="h-6 w-20" />
      </Link>
    </div>
  );
};
