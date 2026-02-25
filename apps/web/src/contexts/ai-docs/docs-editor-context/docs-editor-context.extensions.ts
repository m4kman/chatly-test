import Bold from '@tiptap/extension-bold';
import { BubbleMenu } from '@tiptap/extension-bubble-menu';
import CharacterCount from '@tiptap/extension-character-count';
import Image from '@tiptap/extension-image';
import Italic from '@tiptap/extension-italic';
import Link from '@tiptap/extension-link';
import { Paragraph } from '@tiptap/extension-paragraph';
import Placeholder from '@tiptap/extension-placeholder';
import Strike from '@tiptap/extension-strike';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyleKit } from '@tiptap/extension-text-style';
import Typography from '@tiptap/extension-typography';
import Underline from '@tiptap/extension-underline';
import { Dropcursor, Selection } from '@tiptap/extensions';
import StarterKit from '@tiptap/starter-kit';

import { ConditionalHeading } from '@/libs/tiptap-extensions/conditional-heading';
import {
  ConditionalBulletList,
  ConditionalListItem,
  ConditionalListKit,
  ConditionalOrderedList,
  ConditionalTaskItem,
  ConditionalTaskList,
} from '@/libs/tiptap-extensions/conditional-lists';
import {
  ConditionalTable,
  ConditionalTableCell,
  ConditionalTableCommands,
  ConditionalTableHeader,
  ConditionalTableKit,
  ConditionalTableRow,
} from '@/libs/tiptap-extensions/conditional-table';
import { CustomDragHandle } from '@/libs/tiptap-extensions/custom-draghandle';
import { DivStyles } from '@/libs/tiptap-extensions/div-styles';
import { ImageLoader } from '@/libs/tiptap-extensions/image-loader';
import { Indent } from '@/libs/tiptap-extensions/indent';
import { PreserveAllStyles } from '@/libs/tiptap-extensions/preserve-styles';
import { SpanStyles } from '@/libs/tiptap-extensions/span-styles';

export const DOCS_EDITOR_EXTENSIONS = [
  BubbleMenu.configure({
    shouldShow: ({ editor }) => {
      return editor.state.selection.content().size > 0;
    },
  }),
  CustomDragHandle,
  PreserveAllStyles,
  DivStyles,
  SpanStyles,
  StarterKit.configure({
    bulletList: false,
    orderedList: false,
    listItem: false,
    trailingNode: false,
    dropcursor: false,
  }),
  Image.configure({
    inline: false,
    allowBase64: true,
    resize: {
      enabled: true,
      directions: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      minWidth: 50,
      minHeight: 50,
      alwaysPreserveAspectRatio: false,
    },
  }),
  Dropcursor.configure({
    color: '#3b82f6',
    width: 2,
  }),
  Selection.configure({
    className: 'docs-selection-highlight',
  }),
  Bold,
  Italic,
  Underline,
  Strike,
  Typography,
  Indent,
  Placeholder.configure({
    placeholder: ({ editor: placeholderEditor, node }) => {
      const isListNode =
        node.type.name === 'taskList' ||
        node.type.name === 'orderedList' ||
        node.type.name === 'bulletList' ||
        node.type.name === 'table' ||
        node.type.name === 'tableRow' ||
        (node.type.name === 'divStyles' && node.content.size > 2);
      const editorHasContent = placeholderEditor && !placeholderEditor.isEmpty;

      if (isListNode || editorHasContent) {
        return '';
      }

      return 'Start writing...';
    },
  }),
  TextAlign.configure({
    types: ['heading', 'paragraph', 'listItem', 'taskItem'],
  }),
  TextStyleKit,
  ConditionalTable.configure({
    HTMLAttributes: {
      style:
        'border-collapse: collapse; width: 100%; table-layout: fixed; border: 1px solid #000;',
    },
  }),
  ConditionalTableCell.configure({
    HTMLAttributes: {
      style: 'border: 1px solid #000; padding: 8px; min-height: 32px;',
    },
  }),
  ConditionalTableHeader.configure({
    HTMLAttributes: {
      style: 'border: 1px solid #000; padding: 8px; min-height: 32px;',
    },
  }),
  ConditionalTableRow.configure({
    HTMLAttributes: {
      style: 'border: 1px solid #000;',
    },
  }),
  ConditionalTableKit.configure({
    table: {
      HTMLAttributes: {
        style:
          'border-collapse: collapse; width: 100%; table-layout: fixed; border: 1px solid #000;',
      },
      allowTableNodeSelection: false,
      lastColumnResizable: true,
      resizable: true,
    },
  }),
  ConditionalTableCommands,
  ConditionalHeading.configure({
    levels: [1, 2, 3],
    HTMLAttributes: {
      class: 'docs-heading',
    },
  }),
  Paragraph,
  ConditionalListKit.configure({
    listItem: {
      HTMLAttributes: {
        style: 'margin-left: 12px;',
      },
    },
    taskItem: {
      HTMLAttributes: {
        style:
          'list-style: none; display: flex; align-items: center; gap: 8px;',
      },
    },
  }),
  ConditionalListItem.configure({
    HTMLAttributes: {
      style: 'margin-left: 12px;',
    },
  }),
  ConditionalBulletList.configure({
    HTMLAttributes: {
      style: 'list-style-type: disc; margin-left: 12px;',
    },
  }),
  ConditionalOrderedList.configure({
    HTMLAttributes: {
      style: 'list-style-type: decimal; margin-left: 12px;',
    },
  }),
  ConditionalTaskItem.configure({
    HTMLAttributes: {
      style: 'list-style: none; display: flex; align-items: center; gap: 8px;',
    },
  }),
  ConditionalTaskList.configure({
    HTMLAttributes: {
      style: 'list-style-type: none; padding-left: 0; margin-left: 12px;',
    },
  }),
  Link.configure({
    openOnClick: true,
    autolink: true,
    defaultProtocol: 'https',
    HTMLAttributes: {
      style: 'color: #800080; text-decoration: underline; cursor: pointer;',
      rel: 'noopener noreferrer',
      target: null,
    },
  }),
  ImageLoader,
  CharacterCount,
];
