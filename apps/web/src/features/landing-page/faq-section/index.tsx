import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import Link from 'next/link';

import { FAQs } from '@/features/faqs';

export const FAQSection: FC = () => {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-11">
      <div className="space-y-2">
        <h2 className="text-center text-heading-md font-bold text-primary tablet:text-heading-lg laptop:text-heading-xl">
          Still Got Some Questions?
        </h2>
        <p className="text-center text-body-sm text-secondary tablet:text-body-md laptop:text-heading-xs">
          Can’t find the answer you’re looking for? Reach out to our{' '}
          <Link href={ABSOLUTE_ROUTES.SUPPORT} className="text-brand">
            customer support
          </Link>{' '}
          team
        </p>
      </div>

      <FAQs />
    </div>
  );
};
