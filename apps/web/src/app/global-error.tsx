'use client';

import type { NextErrorProps } from '@repo/types/next';
import type { FC } from 'react';

import { ErrorStatus } from '@/features/error-status';
import { useLogErrorEvent } from '@/hooks/use-log-error-event';
import { googleSansFlex } from '@/layouts/root-layout/root-layout.utils';

const GlobalError: FC<NextErrorProps> = ({ reset, error }) => {
  useLogErrorEvent({ error });

  return (
    <html lang="en">
      <body
        className={`${googleSansFlex.className} ${googleSansFlex.variable}`}
      >
        <ErrorStatus
          title="Oops! Something went wrong :("
          description={
            'We ran into a problem while processing your request.\nPlease try again later, or contact support if the problem persists.'
          }
          reset={reset}
        />
      </body>
    </html>
  );
};

export default GlobalError;
