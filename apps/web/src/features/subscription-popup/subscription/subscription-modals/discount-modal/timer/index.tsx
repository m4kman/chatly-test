import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { useIsMounted } from 'usehooks-ts';

import { TimerContainer } from './timer-container';
import { useTimer } from './use-timer';

interface TimerProps {
  minutes?: number;
  endTime?: Date;
  containerClassName?: string;
  separatorClassName?: string;
  showHours?: boolean;
}

export const Timer: FC<TimerProps> = ({
  minutes,
  endTime,
  containerClassName,
  separatorClassName,
  showHours = false,
}) => {
  const isMounted = useIsMounted();

  const { timeLeft } = useTimer({ minutes, endTime });

  // Show placeholder values during SSR to avoid hydration mismatch
  const hours = isMounted() ? timeLeft.hours() : 0;
  const mins = isMounted() ? timeLeft.minutes() : 0;
  const secs = isMounted() ? timeLeft.seconds() : 0;

  return (
    <div className="flex items-center justify-center gap-3">
      {showHours && (
        <>
          <TimerContainer time={hours} className={containerClassName} />
          <span
            className={cn(
              'text-heading-xs font-bold text-primary',
              separatorClassName
            )}
          >
            :
          </span>
        </>
      )}
      <TimerContainer time={mins} className={containerClassName} />
      <span
        className={cn(
          'text-heading-xs font-bold text-primary',
          separatorClassName
        )}
      >
        :
      </span>
      <TimerContainer time={secs} className={containerClassName} />
    </div>
  );
};
