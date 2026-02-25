import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { LoaderIcon } from '@repo/icons/loader';
import { cn } from '@repo/ui/cn';

export const Spinner: FC<PropsWithClassName> = ({ className }) => (
  <LoaderIcon className={cn('size-4 animate-spin text-primary', className)} />
);
