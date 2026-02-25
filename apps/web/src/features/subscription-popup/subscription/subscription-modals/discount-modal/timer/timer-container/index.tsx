import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

interface TimerContainerProps {
  time: number;
  className?: string;
}

export const TimerContainer: FC<TimerContainerProps> = ({
  time,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex size-12 items-center justify-center rounded-xl border border-secondary bg-surface p-2.5 text-body-lg font-medium text-primary tabular-nums',
        className
      )}
    >
      {String(time).padStart(2, '0')}
    </div>
  );
};
