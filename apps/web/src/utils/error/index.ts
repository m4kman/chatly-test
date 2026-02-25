import type { ErrorResponse } from '@repo/libs/http-client/http-client.types';
import { SERVICE_ERROR } from '@repo/constants/toast-text';
import { HTTPClientErrorCodes } from '@repo/libs/http-client/http-client.utils';
import { GenericErrorObjectSchema } from '@repo/types/service';
import { toast } from '@/components/toast';

/**
 * Extracts the error message from an HTTP client error.
 *
 * @param error - The error object or error response.
 * @returns The extracted error message.
 */
export const extractHTTPClientErrorMessage = (
  error: Error | ErrorResponse<Error | null>
): string => {
  let errorMessage: string = 'Unknown';
  try {
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (error?.code === 'error') {
      if (error?.statusCode === HTTPClientErrorCodes.ABORTED) {
        errorMessage = 'Request cancelled';
      } else {
        errorMessage = error.error?.message ?? 'Failed to extract error';
      }
    }
  } catch (err) {
    if (err instanceof Error) {
      errorMessage = `CatchError: ${err.message}`;
    } else {
      errorMessage = 'Look into this case if occurs';
    }
  }
  return errorMessage;
};

export const createServiceErrorHandler = () => {
  const triggerServiceToast = (code: number) => {
    switch (code) {
      case 206:
        toast.error(SERVICE_ERROR[206]);
        break;
      case 451:
        toast.error(SERVICE_ERROR[451]);
        break;
      case 402:
        toast.error(SERVICE_ERROR[402]);
        break;
      case 400:
        toast.error(SERVICE_ERROR[400]);
        break;
      default:
        toast.error('An unexpected error occurred. Please try again later.');
    }
  };

  // TODO: @Hassam - Need to update this to make it generic and use CustomError
  // class instead of checking for statusCode in error object
  const handleServiceError = (error: unknown) => {
    const socketError = GenericErrorObjectSchema.safeParse(error);

    if (socketError.success) {
      triggerServiceToast(socketError.data.code);
      return;
    }

    if (
      typeof error === 'object' &&
      error &&
      'statusCode' in error &&
      typeof error.statusCode === 'number'
    ) {
      triggerServiceToast(error.statusCode);
    } else {
      toast.error('An unexpected error occurred. Please try again later.');
    }
  };

  return { handleServiceError };
};
