'use client';

import { useEffect, useState } from 'react';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface FormattedCountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

interface UseCountdownOptions {
  targetDate: string | Date;
}

interface UseCountdownReturn {
  timeRemaining: CountdownTime;
  formattedTime: FormattedCountdownTime;
  isExpired: boolean;
}

const formatNumber = (num: number): string => {
  return num.toString().padStart(2, '0');
};

const calculateTimeRemaining = (targetDate: string | Date): CountdownTime => {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const difference = target - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
};

export const useCountdown = ({
  targetDate,
}: UseCountdownOptions): UseCountdownReturn => {
  const [timeRemaining, setTimeRemaining] = useState<CountdownTime>(() =>
    calculateTimeRemaining(targetDate)
  );

  useEffect(() => {
    const updateTimer = () => {
      setTimeRemaining(calculateTimeRemaining(targetDate));
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formattedTime: FormattedCountdownTime = {
    days: formatNumber(timeRemaining.days),
    hours: formatNumber(timeRemaining.hours),
    minutes: formatNumber(timeRemaining.minutes),
    seconds: formatNumber(timeRemaining.seconds),
  };

  const isExpired =
    timeRemaining.days === 0 &&
    timeRemaining.hours === 0 &&
    timeRemaining.minutes === 0 &&
    timeRemaining.seconds === 0;

  return {
    timeRemaining,
    formattedTime,
    isExpired,
  };
};
