import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';

import { DocsEditor } from '../common/docs-editor';
import { DocsWordCount } from '../common/docs-editor/docs-word-count';
import { EditorToolbar } from '../common/editor-toolbar';
import { TitleBar } from '../common/title-bar';

import { useEditorView } from './use-editor-view';

interface EditorViewProps {
  shouldRenderEditor: boolean;
}

export const EditorView: FC<EditorViewProps> = ({ shouldRenderEditor }) => {
  const { editor, docsWidth, containerWidth, containerRef, shouldOpenEditor } =
    useEditorView(shouldRenderEditor);

  if (!editor) return null;

  return (
    <motion.div
      className="size-full p-6"
      initial={{ x: '100%', opacity: 0 }}
      animate={{
        x: shouldOpenEditor ? 0 : '100%',
        opacity: shouldOpenEditor ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="relative hidden size-full flex-col items-center justify-start gap-4 rounded-3xl border border-primary bg-fill-elevated p-4 shadow-sm desktop-sm:flex">
        <TitleBar />
        <EditorToolbar />
        <div
          className={cn(
            'scrollbar-minimal flex size-full flex-col items-center justify-start overflow-auto rounded-3xl p-6',
            {
              'items-start': docsWidth > 1 || docsWidth === 0,
            }
          )}
          ref={containerRef}
        >
          {shouldRenderEditor && (
            <DocsEditor editor={editor} containerWidth={containerWidth - 48} />
          )}
        </div>
        <div className="absolute right-4 bottom-4">
          <DocsWordCount />
        </div>
      </div>
    </motion.div>
  );
};
