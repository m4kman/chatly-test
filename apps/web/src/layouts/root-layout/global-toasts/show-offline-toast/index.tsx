'use client';

import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useEffect } from 'react';

import { useSidebar } from '@/components/sidebar';
import { toast } from '@/components/toast';

import { CONNECTION_INFO_TOAST_CLASSNAMES } from './show-offline-toast.constants';

const OFFLINE_TOAST_DURATION = 10000;

export const ShowOfflineToast: FC = () => {
  const { isSidebarOpen } = useSidebar();
  useEffect(() => {
    const handleOnOffline = () => {
      toast.warning('There seems to be a problem with the connection.', {
        className: cn(CONNECTION_INFO_TOAST_CLASSNAMES, {
          'tablet:ml-[224px]': isSidebarOpen,
        }),
        renderCta: (ctaProps) => (
          <Button
            {...ctaProps}
            onClick={() => {
              window.location.reload();
            }}
          >
            Reload
          </Button>
        ),
        duration: OFFLINE_TOAST_DURATION,
      });
    };

    const handleOnOnline = () => {
      toast.success('You are back online!', {
        className: cn(CONNECTION_INFO_TOAST_CLASSNAMES, {
          'tablet:ml-[224px]': isSidebarOpen,
        }),
      });
    };

    window.addEventListener('offline', handleOnOffline);
    window.addEventListener('online', handleOnOnline);

    return () => {
      window.removeEventListener('offline', handleOnOffline);
      window.removeEventListener('online', handleOnOnline);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};
