import { BoldIcon } from '@repo/icons/bold-icon';
import { ItalicIcon } from '@repo/icons/italic-icon';
import { StrikeThroughIcon } from '@repo/icons/strike-through-icon';
import { UnderlineIcon } from '@repo/icons/underline-icon';
import { useCallback, useMemo } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

import {
  UTILITY_TOOLS_TRACK_MAP,
  UtilityToolActions,
} from './use-utility-tools.constants';

export const useUtilityTools = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const { trackAction } = useDocsChatContext();

  const trackActionHandler = useCallback(
    (action: UtilityToolActions, actionHandler: () => void) => {
      actionHandler();
      trackAction(UTILITY_TOOLS_TRACK_MAP[action]);
    },
    [trackAction]
  );

  const utilityTools = useMemo(
    () => [
      {
        label: UtilityToolActions.BOLD,
        icon: BoldIcon,
        onClick: () => editor?.commands.toggleBold(),
        active: editor?.isActive('bold'),
      },
      {
        label: UtilityToolActions.ITALIC,
        icon: ItalicIcon,
        onClick: () => editor?.commands.toggleItalic(),
        active: editor?.isActive('italic'),
      },
      {
        label: UtilityToolActions.UNDERLINE,
        icon: UnderlineIcon,
        onClick: () => editor?.commands.toggleUnderline(),
        active: editor?.isActive('underline'),
      },
      {
        label: UtilityToolActions.STRIKETHROUGH,
        icon: StrikeThroughIcon,
        onClick: () => editor?.commands.toggleStrike(),
        active: editor?.isActive('strike'),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editor, editorStateVersion, trackAction]
  );

  return {
    utilityTools,
    trackActionHandler,
  };
};
