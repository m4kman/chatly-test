'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseTypewriterCycleOptions {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  autoStart?: boolean;
}

const TypewriterPhase = {
  TYPING: 'typing',
  PAUSING: 'pausing',
  DELETING: 'deleting',
} as const;

type TypewriterPhaseTypes =
  (typeof TypewriterPhase)[keyof typeof TypewriterPhase];

export const useTypewriterCycle = ({
  words,
  typeSpeed = 80,
  deleteSpeed = 50,
  pauseDuration = 2000,
  autoStart = true,
}: UseTypewriterCycleOptions) => {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<TypewriterPhaseTypes>(
    TypewriterPhase.TYPING
  );
  const [isRunning, setIsRunning] = useState(autoStart);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentWord = words[wordIndex] || '';

  const clearCurrentTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  /* eslint-disable react-web-api/no-leaked-timeout -- Timeouts are properly cleaned up via timeoutRef and clearCurrentTimeout */
  useEffect(() => {
    if (!isRunning || words.length === 0) return () => {};

    clearCurrentTimeout();

    if (phase === TypewriterPhase.TYPING) {
      if (displayText.length < currentWord.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }, typeSpeed);
      } else {
        setPhase(TypewriterPhase.PAUSING);
      }
    } else if (phase === TypewriterPhase.PAUSING) {
      timeoutRef.current = setTimeout(() => {
        setPhase(TypewriterPhase.DELETING);
      }, pauseDuration);
    } else if (phase === TypewriterPhase.DELETING) {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deleteSpeed);
      } else {
        setWordIndex((prev) => (prev + 1) % words.length);
        setPhase(TypewriterPhase.TYPING);
      }
    }

    return () => clearCurrentTimeout();
  }, [
    isRunning,
    phase,
    displayText,
    currentWord,
    words.length,
    typeSpeed,
    deleteSpeed,
    pauseDuration,
    clearCurrentTimeout,
  ]);
  /* eslint-enable react-web-api/no-leaked-timeout */

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const stop = useCallback(() => {
    setIsRunning(false);
    clearCurrentTimeout();
  }, [clearCurrentTimeout]);

  const reset = useCallback(() => {
    clearCurrentTimeout();
    setDisplayText('');
    setWordIndex(0);
    setPhase(TypewriterPhase.TYPING);
  }, [clearCurrentTimeout]);

  return {
    displayText,
    phase,
    wordIndex,
    isRunning,
    start,
    stop,
    reset,
  };
};
