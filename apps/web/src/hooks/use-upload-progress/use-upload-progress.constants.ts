import type { UseUploadProgressOptions } from './use-upload-progress.types';

export const DEFAULT_UPLOAD_PROGRESS_OPTIONS: Required<UseUploadProgressOptions> =
  {
    intervalMs: 150,
    maxPendingProgress: 85,
    pendingStepSize: 3,
    completionIntervalMs: 50,
    completionStepSize: 8,
  };
