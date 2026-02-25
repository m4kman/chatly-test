import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LockIcon } from '@repo/icons/lock-icon';
import Link from 'next/link';
import * as React from 'react';

export const AuthFormPrivacyTerms: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="flex items-center gap-1 [&>svg]:h-[13.5px] [&>svg]:w-[11.5px]">
        <LockIcon />
        <p className="text-center text-body-sm font-medium xl:text-body-md">
          Your data is safe, secure and fully private.
        </p>
      </div>
      <p className="text-center text-body-xs text-tertiary">
        By continuing, you agree to our{' '}
        <span className="underline">
          <Link href={ABSOLUTE_ROUTES.TERMS_AND_SERVICES}> Terms of Use</Link>
        </span>{' '}
        and{' '}
        <span className="underline">
          <Link href={ABSOLUTE_ROUTES.PRIVACY_POLICY}>Privacy Policy</Link>
        </span>
        , and to receive product updates and promotions.
      </p>
    </div>
  );
};
