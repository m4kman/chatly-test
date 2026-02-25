import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import utc from 'dayjs/plugin/utc';
import { useCallback, useEffect, useState } from 'react';

dayjs.extend(duration);
dayjs.extend(utc);

interface UseTimerProps {
  minutes?: number;
  endTime?: Date;
}

const calculateTimeLeft = (endTime: Date) => {
  const now = dayjs.utc();
  const end = dayjs.utc(endTime);
  const diff = end.diff(now, 'millisecond');
  return dayjs.duration(Math.max(0, diff));
};

export const useTimer = ({ minutes, endTime }: UseTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(() => {
    if (endTime) {
      return calculateTimeLeft(endTime);
    }
    return dayjs.duration(minutes ?? 0, 'minutes');
  });

  const closeDiscountDialog = useDialogStore((state) => state.closeDialog);

  const updateTimeLeft = useCallback(() => {
    if (endTime) {
      const newDuration = calculateTimeLeft(endTime);
      setTimeLeft(newDuration);
      return newDuration.asSeconds() <= 0;
    }
    return false;
  }, [endTime]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (endTime) {
        const isExpired = updateTimeLeft();
        if (isExpired) {
          clearInterval(interval);
          closeDiscountDialog(DialogName.DISCOUNT_MODAL);
        }
      } else {
        setTimeLeft((currentDuration) => {
          const newDuration = currentDuration.subtract(1, 'second');
          if (newDuration.asSeconds() <= 0) {
            clearInterval(interval);
            closeDiscountDialog(DialogName.DISCOUNT_MODAL);
            return dayjs.duration(0);
          }
          return newDuration;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [closeDiscountDialog, endTime, updateTimeLeft]);

  return { timeLeft };
};
