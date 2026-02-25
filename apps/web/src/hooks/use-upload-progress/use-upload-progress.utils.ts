import type {
  CalculateCompletionProgressParams,
  CalculatePendingProgressParams,
} from './use-upload-progress.types';

export const calculatePendingProgress = ({
  currentProgress,
  maxPendingProgress,
  pendingStepSize,
}: CalculatePendingProgressParams): number => {
  const remaining = maxPendingProgress - currentProgress;
  const step = Math.max(1, Math.min(pendingStepSize, remaining * 0.1));
  const next = currentProgress + step;
  return next >= maxPendingProgress ? maxPendingProgress : next;
};

export const calculateCompletionProgress = ({
  currentProgress,
  completionStepSize,
}: CalculateCompletionProgressParams): number => {
  const next = currentProgress + completionStepSize;
  return next >= 100 ? 100 : next;
};

export const clearUploadInterval = (
  intervalRef: React.RefObject<NodeJS.Timeout | null>
): void => {
  if (intervalRef.current) {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }
};
