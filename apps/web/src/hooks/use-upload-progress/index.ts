import type {
  UseUploadProgressOptions,
  UseUploadProgressReturn,
} from './use-upload-progress.types';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_UPLOAD_PROGRESS_OPTIONS } from './use-upload-progress.constants';
import {
  calculateCompletionProgress,
  calculatePendingProgress,
} from './use-upload-progress.utils';

type ProgressStatus = 'idle' | 'pending' | 'completing' | 'complete';

export const useUploadProgress = (
  options?: UseUploadProgressOptions
): UseUploadProgressReturn => {
  const opts = useMemo(
    () => ({ ...DEFAULT_UPLOAD_PROGRESS_OPTIONS, ...options }),
    [options]
  );

  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<ProgressStatus>('idle');
  const intervalRef = useRef<number | null>(null);

  const clearUploadInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    clearUploadInterval();
    setProgress(0);
    setStatus('pending');
  }, [clearUploadInterval]);

  const completeProgress = useCallback(() => {
    setStatus('completing');
  }, []);

  const resetProgress = useCallback(() => {
    clearUploadInterval();
    setProgress(0);
    setStatus('idle');
  }, [clearUploadInterval]);

  /* eslint-disable react-web-api/no-leaked-interval -- Intervals are properly cleaned up via intervalRef and clearUploadInterval */
  useEffect(() => {
    clearUploadInterval();

    if (status === 'pending') {
      intervalRef.current = window.setInterval(() => {
        setProgress((prev) =>
          calculatePendingProgress({
            currentProgress: prev,
            maxPendingProgress: opts.maxPendingProgress,
            pendingStepSize: opts.pendingStepSize,
          })
        );
      }, opts.intervalMs);
    }

    if (status === 'completing') {
      intervalRef.current = window.setInterval(() => {
        setProgress((prev) => {
          const next = calculateCompletionProgress({
            currentProgress: prev,
            completionStepSize: opts.completionStepSize,
          });

          if (next >= 100) {
            // Use queueMicrotask to avoid state update during render
            queueMicrotask(() => setStatus('complete'));
            return 100;
          }

          return next;
        });
      }, opts.completionIntervalMs);
    }

    return clearUploadInterval;
  }, [status, opts, clearUploadInterval]);
  /* eslint-enable react-web-api/no-leaked-interval */

  return {
    progress,
    isComplete: status === 'complete',
    startProgress,
    completeProgress,
    resetProgress,
  };
};
