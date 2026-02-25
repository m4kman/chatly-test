import { BulletListIcon } from '@repo/icons/bullet-list-icon';
import { CheckListIcon } from '@repo/icons/check-list-icon';
import { NumberListIcon } from '@repo/icons/number-list-icon';
import { useCallback, useMemo, useState } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

import { ListType } from './list.types';

export const useListDropdown = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const { trackDetail } = useDocsChatContext();
  const [listType, setListType] = useState<ListType>(ListType.BULLET_LIST);

  const trackListChangeHandler = useCallback(
    (listValue: ListType, action: () => void) => {
      action();
      trackDetail(SessionDetailKey.LIST_USED, listValue);
    },
    [trackDetail]
  );

  const listTypes = useMemo(
    () => [
      {
        value: ListType.BULLET_LIST,
        itemNodeName: 'listItem',
        icon: BulletListIcon,
        active: editor?.isActive('bulletList'),
        onClick: () => {
          setListType(ListType.BULLET_LIST);
          editor?.commands.toggleBulletList();
        },
      },
      {
        value: ListType.ORDERED_LIST,
        itemNodeName: 'listItem',
        icon: NumberListIcon,
        active: editor?.isActive('orderedList'),
        onClick: () => {
          setListType(ListType.ORDERED_LIST);
          editor?.commands.toggleOrderedList();
        },
      },
      {
        value: ListType.TASK_LIST,
        itemNodeName: 'taskItem',
        icon: CheckListIcon,
        active: editor?.isActive('taskList'),
        onClick: () => {
          setListType(ListType.TASK_LIST);
          editor?.commands.toggleTaskList();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editor, editorStateVersion, trackDetail]
  );
  return { listType, listTypes, trackListChangeHandler };
};
