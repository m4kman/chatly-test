'use client';

import { IMPORTANT_TOAST_ID } from '@repo/constants/toast';
import { AlertCircleIcon } from '@repo/icons/alert-circle';
import { CheckCircleIcon } from '@repo/icons/check-circle';
import { CrossCircleIcon } from '@repo/icons/cross-circle';
import { toast, Toaster, useToasterStore } from '@repo/ui/toast';
import { useEffect } from 'react';

const TOAST_LIMIT = 1;

export const InitializeToast = () => {
  const { toasts } = useToasterStore();

  useEffect(() => {
    toasts
      .filter((t) => t.visible) // Only consider visible toasts
      .filter((t) => t.id !== IMPORTANT_TOAST_ID) // not an exception?
      .filter((_, i) => i >= TOAST_LIMIT) // Is toast index over limit and not an exception?
      .forEach((t) => toast.remove(t.id)); // Remove – Use toast.dismiss(t.id) for exit animation
  }, [toasts]);

  return (
    <Toaster
      reverseOrder
      containerStyle={{
        top: 74,
      }}
      toastOptions={{
        error: {
          icon: (
            <CrossCircleIcon className="size-5 stroke-[1.5] text-critical" />
          ),
        },
        success: {
          icon: (
            <CheckCircleIcon className="size-5 stroke-[1.5] text-success" />
          ),
        },
        warning: {
          icon: (
            <AlertCircleIcon className="size-5 stroke-[1.5] text-warning" />
          ),
        },
        info: {
          icon: <AlertCircleIcon className="size-5 stroke-[1.5] text-info" />,
        },
        className: 'toast',
      }}
    />
  );
};

export default InitializeToast;
