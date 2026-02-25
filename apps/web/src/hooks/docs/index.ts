import type { QueryObserverResult } from '@tanstack/react-query';
import type { Chat } from '@/types/chat-history';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useQuery } from '@tanstack/react-query';
import { useUserStoreContext } from '@/stores/user-store';
import { getParsedChats } from '@/utils/ai-docs';

import { DocsQueryKeysEnum } from './docs.types';

export const useGetDocsHistory = (): QueryObserverResult<Chat[]> => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: [DocsQueryKeysEnum.GET_DOCS_HISTORY],
    queryFn: () => getParsedChats(),
    enabled: isHistoryActive && !!user,
  });
};
