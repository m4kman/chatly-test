'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';

import { Spinner } from '@/components/spinner';
import { useGoToStripeBilling } from '@/hooks/payment/subscription';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';

export const BillingAndInvoiceCTA: FC<PropsWithChildren> = ({ children }) => {
  const billingInvoiceMutation = useGoToStripeBilling();

  return (
    <Button
      size="sm"
      variant="outline"
      type="button"
      shape="rect"
      className="flex-1 gap-2 text-nowrap"
      onClick={() => {
        billingInvoiceMutation.mutate(undefined, {
          onSuccess: handleRedirectSuccess,
          onError: handleRedirectError,
        });
      }}
      disabled={billingInvoiceMutation.isPending}
    >
      {billingInvoiceMutation.isPending ? (
        <Spinner className="size-4" />
      ) : (
        <>
          {children}
          <ArrowUpRightIcon className="size-5 stroke-current stroke-[1.5]" />
        </>
      )}
    </Button>
  );
};
