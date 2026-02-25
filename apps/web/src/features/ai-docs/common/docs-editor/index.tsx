import type { Editor } from '@tiptap/core';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { ContextMenu, ContextMenuTrigger } from '@repo/ui/context-menu';
import { Skeleton } from '@repo/ui/skeleton';
import { EditorContent } from '@tiptap/react';

import { DocFloatingActions } from './doc-floating-actions';
import { ExportModal } from './export-modal';
import { TableMenu } from './table-menu';
import { useDocsEditor } from './use-docs-editor';

interface DocsEditorProps {
  editor: Editor;
  containerWidth: number;
}

export const DocsEditor: FC<DocsEditorProps> = ({ editor, containerWidth }) => {
  const {
    loading,
    docsWidth,
    wrapperStyle,
    scaleStyle,
    showSekeleton,
    isChatMode,
  } = useDocsEditor(containerWidth, editor);

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild className="p-0">
          <div style={wrapperStyle}>
            {showSekeleton ? (
              <div className="light flex h-fit min-h-[968px] flex-col items-start justify-start gap-2 rounded-2xl bg-white px-20 py-[60px] shadow-md tablet:w-[658px] desktop-sm:w-[768px]">
                <div className="flex w-full flex-col items-start justify-start gap-2 bg-[linear-gradient(180deg,rgba(255,255,255,0.00)_0%,rgba(var(--bg-primary),0.00)_100%)]">
                  <Skeleton className="h-4 w-full rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-[90%] rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-full rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-[90%] rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-[80%] rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-[90%] rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-full rounded-full bg-surface-secondary" />
                  <Skeleton className="h-4 w-[80%] rounded-full bg-surface-secondary" />
                </div>
              </div>
            ) : (
              <EditorContent
                editor={editor}
                className={cn(
                  'rounded-2xl border border-primary bg-white shadow-md',
                  {
                    '[&_.docs-tiptap]:animate-pulse-docs':
                      !isChatMode && loading,
                    'h-fit min-h-242 w-full tablet:w-164.5 desktop-sm:w-3xl':
                      docsWidth === 1,
                  }
                )}
                style={scaleStyle}
              />
            )}
          </div>
        </ContextMenuTrigger>
        <TableMenu />
      </ContextMenu>
      <ExportModal />
      <DocFloatingActions editor={editor} />
    </>
  );
};
