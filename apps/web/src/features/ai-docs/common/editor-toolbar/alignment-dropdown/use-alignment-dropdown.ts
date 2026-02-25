import { CenterAlignIcon } from '@repo/icons/center-align-icon';
import { JustifyAlignIcon } from '@repo/icons/justify-align-icon';
import { LeftAlignIcon } from '@repo/icons/left-align-icon';
import { RightAlignIcon } from '@repo/icons/right-align-icon';
import { useCallback, useMemo, useState } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const useAlignmentDropdown = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const { trackDetail } = useDocsChatContext();
  const [alignment, setAlignment] = useState<string>('left');

  const trackAlignmentHandler = useCallback(
    (alignmentValue: string, action: () => void) => {
      action();
      trackDetail(SessionDetailKey.PARAGRAPH_ALIGNMENT, alignmentValue);
    },
    [trackDetail]
  );

  const alignmentOptions = useMemo(
    () => [
      {
        label: 'Left',
        value: 'left',
        icon: LeftAlignIcon,
        active: !!editor?.isActive({ textAlign: 'left' }),
        onClick: () => {
          setAlignment('left');
          editor?.commands.toggleTextAlign('left');
        },
      },
      {
        label: 'Center',
        value: 'center',
        icon: CenterAlignIcon,
        active: !!editor?.isActive({ textAlign: 'center' }),
        onClick: () => {
          setAlignment('center');
          editor?.commands.toggleTextAlign('center');
        },
      },
      {
        label: 'Right',
        value: 'right',
        icon: RightAlignIcon,
        active: !!editor?.isActive({ textAlign: 'right' }),
        onClick: () => {
          setAlignment('right');
          editor?.commands.toggleTextAlign('right');
        },
      },
      {
        label: 'Justify',
        value: 'justify',
        icon: JustifyAlignIcon,
        active: !!editor?.isActive({ textAlign: 'justify' }),
        onClick: () => {
          setAlignment('justify');
          editor?.commands.toggleTextAlign('justify');
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editor, editorStateVersion]
  );

  return { trackAlignmentHandler, alignment, alignmentOptions };
};
