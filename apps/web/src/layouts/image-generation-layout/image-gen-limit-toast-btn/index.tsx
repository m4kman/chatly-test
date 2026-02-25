import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

export const ImageGenLimitToastBtn: FC = ({ ...restProps }) => {
  return (
    <Button
      asChild
      className="h-8 w-[91px] rounded-xl bg-fill-warning text-body-sm font-medium whitespace-nowrap text-inverse-fixed"
      size="none"
      {...restProps}
    >
      <Link href={ABSOLUTE_ROUTES.SUBSCRIPTION}>See Plans</Link>
    </Button>
  );
};
