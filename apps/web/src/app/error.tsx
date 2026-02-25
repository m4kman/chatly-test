'use client';

import type { NextErrorProps } from '@repo/types/next';
import type { FC } from 'react';

import { ErrorStatus } from '@/features/error-status';
import { useLogErrorEvent } from '@/hooks/use-log-error-event';

const Error: FC<NextErrorProps> = ({ reset, error }) => {
  useLogErrorEvent({ error });

  return (
    <ErrorStatus
      title="Oops! Something went wrong :("
      description={
        'We ran into a problem while processing your request.\nPlease try again later, or contact support if the problem persists.'
      }
      reset={reset}
    />
  );
};

export default Error;
