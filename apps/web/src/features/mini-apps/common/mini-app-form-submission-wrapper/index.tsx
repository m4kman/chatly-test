import type { PropsWithChildren, PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';

import { useMiniAppFormSubmissionWrapper } from './use-mini-app-form-submission-wrapper';

export const MiniAppFormSubmissionWrapper: FC<
  PropsWithChildren<PropsWithClassName>
> = ({ children, className }) => {
  const { onSubmit, formHook } = useMiniAppFormSubmissionWrapper();

  return (
    <form onSubmit={formHook.handleSubmit(onSubmit)} className={className}>
      {children}
    </form>
  );
};
