import type {
  FocusPosition,
  JSONContent,
  MarkdownRendererHelpers,
} from '@tiptap/core';
import type { Extensions } from '@tiptap/react';
import type { FC, ReactNode } from 'react';
import Document from '@tiptap/extension-document';
import { ListKit } from '@tiptap/extension-list';
import Paragraph from '@tiptap/extension-paragraph';
import Placeholder from '@tiptap/extension-placeholder';
import Text from '@tiptap/extension-text';
import { UndoRedo } from '@tiptap/extensions';
import { Markdown } from '@tiptap/markdown';
import { EditorContext, useEditor } from '@tiptap/react';
import { useEffect, useMemo } from 'react';

import { DoubleClickWordSelectExtension } from '@/components/prompt-box/prompt-box-tiptap/extensions/double-click-word-select';
import { ModifyTiptapBackspaceExtension } from '@/components/prompt-box/prompt-box-tiptap/extensions/modify-tiptap-backspace';
import { ModifyTiptapEnterExtension } from '@/components/prompt-box/prompt-box-tiptap/extensions/modify-tiptap-enter';
import { PreserveNewlinesPasteExtension } from '@/components/prompt-box/prompt-box-tiptap/extensions/preserve-newlines-paste';

interface EditorCustomProviderProps {
  children: ReactNode;
  initialContent?: string;
  placeholder?: string;
  additionalExtensions?: Extensions;
  autoFocus?: FocusPosition;
  immediatelyRender?: boolean;
}

export const EditorCustomProvider: FC<EditorCustomProviderProps> = ({
  children,
  initialContent = '',
  placeholder = 'Type your message...',
  additionalExtensions = [],
  autoFocus = true,
  immediatelyRender = false,
}) => {
  const defaultExtensions: Extensions = [
    // Extend Document to use single newline separator between blocks instead of double
    // This makes Shift+Enter produce \n instead of \n\n in markdown output
    Document.extend({
      renderMarkdown: (node: JSONContent, h: MarkdownRendererHelpers) => {
        if (!node.content) {
          return '';
        }

        return h.renderChildren(node.content, '\n');
      },
    }),
    Text,
    Paragraph,
    UndoRedo,
    Placeholder.configure({
      placeholder: ({ node }) => {
        // Don't show a placeholder for ordered or unordered lists
        if (
          node.type.name === 'orderedList' ||
          node.type.name === 'bulletList'
        ) {
          return '';
        }

        return placeholder;
      },
    }),
    Markdown.configure({
      indentation: {
        style: 'space',
        size: 2,
      },
      markedOptions: { breaks: true, gfm: true },
    }),

    ListKit.configure({
      taskItem: false,
      taskList: false,
      bulletList: {
        HTMLAttributes: {
          class: 'list-disc ml-2',
        },
      },
      orderedList: {
        HTMLAttributes: {
          class: 'list-decimal ml-4',
        },
      },
      listItem: {
        HTMLAttributes: {
          class: 'ml-4',
        },
      },
    }),
    ModifyTiptapEnterExtension,
    ModifyTiptapBackspaceExtension,
    DoubleClickWordSelectExtension,
    PreserveNewlinesPasteExtension,
    ...additionalExtensions,
  ];

  const editor = useEditor({
    extensions: defaultExtensions,
    content: initialContent,
    autofocus: autoFocus,
    immediatelyRender,
    contentType: 'markdown',
  });

  useEffect(() => {
    editor?.view.dispatch(editor.state.tr);
  }, [editor]);

  const editorContextValue = useMemo(() => ({ editor }), [editor]);

  return <EditorContext value={editorContextValue}>{children}</EditorContext>;
};
