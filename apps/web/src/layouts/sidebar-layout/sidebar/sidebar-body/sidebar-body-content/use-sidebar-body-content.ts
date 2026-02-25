import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { isMacOs } from 'react-device-detect';

import { useIsClient } from 'usehooks-ts';
import { useSidebar } from '@/components/sidebar';
import { useChatContext } from '@/contexts/chat-context';
import { useUserStoreContext } from '@/stores/user-store';

export const useSidebarBodyContent = () => {
  const { isSidebarClosed } = useSidebar();
  const { triggerIdChange } = useChatContext();
  const router = useRouter();
  const user = useUserStoreContext((state) => state.user);
  const pathname = usePathname();
  const isClient = useIsClient();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && e.shiftKey && (e.key === 'O' || e.key === 'o')) {
        e.preventDefault();
        e.stopPropagation();
        triggerIdChange();
        router.push(ABSOLUTE_ROUTES.CHAT);
      } else if (e.metaKey && (e.key === 'K' || e.key === 'k')) {
        e.preventDefault();
        e.stopPropagation();
        router.push(ABSOLUTE_ROUTES.HISTORY_PAGE);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [router, triggerIdChange]);

  const metaKeyIcon = isMacOs ? '⌘' : 'Ctrl';

  return {
    isSidebarClosed,
    user,
    pathname,
    isClient,
    metaKeyIcon,
    triggerIdChange,
  };
};
