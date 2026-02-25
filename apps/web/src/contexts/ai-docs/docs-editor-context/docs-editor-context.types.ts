import type { Editor } from '@tiptap/core';
import type { Dispatch, SetStateAction } from 'react';

import type { DOCS_WIDTHS, DocumentFormat } from '@/constants/docs';
import type { SelectionInfo } from '@/types/ai-docs';

export type DocsWidthValue = (typeof DOCS_WIDTHS)[number]['value'];

export interface DocsEditorContextState {
  editor: Editor | null;
  wordCount: number;
  setContent: (content: string) => void;
  editorStateVersion: number;
  setEditable: (editable: boolean) => void;
  getContent: () => string;
  exportDoc: ({
    format,
    docName,
  }: {
    format: DocumentFormat;
    docName: string;
  }) => Promise<void>;
  getCurrentSelectionInfo: () => SelectionInfo;
  setDocsWidth: (width: DocsWidthValue) => void;
  docsWidth: DocsWidthValue;
  isDownloading: boolean;
  shouldOpenEditor: boolean;
  setShouldOpenEditor: Dispatch<SetStateAction<boolean>>;
  hasUnsavedChanges: boolean;
  setHasUnsavedChanges: Dispatch<SetStateAction<boolean>>;
}

export interface DocumentMetadata {
  doctype: string | null;
  htmlAttributes: string;
  headContent: string;
  bodyAttributes: string;
  htmlStyle: string;
  bodyStyle: string;
}
