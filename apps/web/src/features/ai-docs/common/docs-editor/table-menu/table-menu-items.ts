import { CutIcon } from '@repo/icons/cut-icon';
import { InsertColIcon } from '@repo/icons/insert-col-icon';
import { MergeIcon } from '@repo/icons/merge-icon';
import { PlusIcon } from '@repo/icons/plus';
import { SplitIcon } from '@repo/icons/split-icon';
import { TableHeaderIcon } from '@repo/icons/table-header-icon';
import { TableIcon } from '@repo/icons/table-icon';
import { TrashIcon } from '@repo/icons/trash';

import { AspectRatioVisual } from '@repo/ui/blocks/aspect-ratio-visual-icon';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export interface TableMenuItem {
  label: string;
  icon: React.ElementType;
  iconClassName?: string;
  onClick?: () => void;
  iconProps?: {
    aspectRatio?: string;
    baseSize?: number;
    padding?: number;
    stroke?: number;
  };
  subMenu?: TableMenuItem[];
}

export const useTableMenuItems = (): TableMenuItem[] => {
  const { editor } = useDocsEditorContext();
  return [
    {
      label: 'Cut',
      icon: CutIcon,
      onClick: () => {
        navigator.clipboard.writeText(editor?.getHTML() || '');
        editor?.commands.deleteSelection();
      },
    },
    {
      label: 'Insert',
      icon: PlusIcon,
      subMenu: [
        {
          label: 'Column Before',
          icon: InsertColIcon,
          onClick: () => editor?.commands.addColumnBefore(),
        },
        {
          label: 'Column After',
          icon: InsertColIcon,
          iconClassName: 'rotate-180',
          onClick: () => editor?.commands.addColumnAfter(),
        },
        {
          label: 'Row Before',
          icon: InsertColIcon,
          iconClassName: 'rotate-90',
          onClick: () => editor?.commands.addRowBefore(),
        },
        {
          label: 'Row After',
          icon: InsertColIcon,
          iconClassName: '-rotate-90',
          onClick: () => editor?.commands.addRowAfter(),
        },
      ],
    },
    {
      label: 'Delete',
      icon: TrashIcon,
      subMenu: [
        {
          label: 'Table',
          icon: TableIcon,
          onClick: () => editor?.commands.deleteTable(),
        },
        {
          label: 'Row',
          icon: AspectRatioVisual,
          iconProps: {
            aspectRatio: '2:1',
            baseSize: 14,
            padding: 0,
          },
          onClick: () => editor?.commands.deleteRow(),
        },
        {
          label: 'Column',
          icon: AspectRatioVisual,
          iconProps: {
            aspectRatio: '1:2',
            baseSize: 14,
            padding: 0,
          },
          onClick: () => editor?.commands.deleteColumn(),
        },
      ],
    },
    {
      label: 'Split',
      icon: SplitIcon,
      onClick: () => editor?.commands.splitCell(),
    },
    {
      label: 'Merge',
      icon: MergeIcon,
      onClick: () => editor?.commands.mergeCells(),
    },
    {
      label: 'Toggle Header',
      icon: TableHeaderIcon,
      subMenu: [
        {
          label: 'Row',
          icon: AspectRatioVisual,
          iconProps: {
            aspectRatio: '2:1',
            baseSize: 14,
            padding: 0,
          },
          onClick: () => editor?.commands.toggleHeaderRow(),
        },
        {
          label: 'Column',
          icon: AspectRatioVisual,
          iconProps: {
            aspectRatio: '1:2',
            baseSize: 14,
            padding: 0,
          },
          onClick: () => editor?.commands.toggleHeaderColumn(),
        },
        {
          label: 'Cell',
          icon: AspectRatioVisual,
          iconProps: {
            aspectRatio: '1:1',
            baseSize: 14,
            padding: 1,
            stroke: 1.5,
          },
          onClick: () => editor?.commands.toggleHeaderCell(),
        },
      ],
    },
  ];
};
