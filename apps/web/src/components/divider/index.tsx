import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

export const Divider: FC<PropsWithClassName> = ({ className }) => {
  return <hr className={cn('w-full border-primary', className)} />;
};
