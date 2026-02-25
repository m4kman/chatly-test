import { useCallback } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import {
  SessionAction,
  SessionDetailKey,
} from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const useTableMenu = () => {
  const { editor } = useDocsEditorContext();
  const { trackAction, trackDetail } = useDocsChatContext();

  const trackActionHandler = useCallback(
    (option: string, action?: () => void) => {
      if (action) {
        action();
      }
      trackAction(SessionAction.TABLE_OPTIONS_USED);
      trackDetail(SessionDetailKey.TABLE_OPTIONS, option);
    },
    [trackAction, trackDetail]
  );

  return {
    shouldShowMenu:
      editor?.isActive('tableCell') || editor?.isActive('tableHeader') || false,
    trackActionHandler,
  };
};
