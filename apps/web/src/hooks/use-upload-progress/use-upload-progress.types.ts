export interface UseUploadProgressOptions {
  intervalMs?: number;
  maxPendingProgress?: number;
  pendingStepSize?: number;
  completionIntervalMs?: number;
  completionStepSize?: number;
}

export interface UseUploadProgressReturn {
  progress: number;
  isComplete: boolean;
  startProgress: () => void;
  completeProgress: () => void;
  resetProgress: () => void;
}

export interface CalculatePendingProgressParams {
  currentProgress: number;
  maxPendingProgress: number;
  pendingStepSize: number;
}

export interface CalculateCompletionProgressParams {
  currentProgress: number;
  completionStepSize: number;
}
