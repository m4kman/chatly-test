import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';
import { usePathname, useRouter } from 'next/navigation';

import { useCallback, useEffect, useState } from 'react';
import { useIsClient } from 'usehooks-ts';

interface UseMiniAppSheetProps {
  slug: string;
}

export const useMiniAppSheet = ({ slug }: UseMiniAppSheetProps) => {
  const router = useRouter();
  const isClient = useIsClient();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(
    () =>
      isClient &&
      sessionStorage.getItem(
        SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST
      ) === '1'
  );

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        sessionStorage.removeItem(
          SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST
        );
        router.back();
        setIsOpen(false);
      }
    },
    [router]
  );

  useEffect(() => {
    if (pathname === ABSOLUTE_ROUTES.MINI_APPS) {
      sessionStorage.removeItem(
        SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST
      );
      setIsOpen(false);
    } else if (pathname.includes(slug)) {
      const openedFromList =
        sessionStorage.getItem(
          SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST
        ) === '1';
      setIsOpen(openedFromList);
    }
  }, [pathname, slug]);

  return {
    isOpen,
    handleOpenChange,
  };
};
