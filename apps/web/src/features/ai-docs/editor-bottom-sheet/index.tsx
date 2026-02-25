import type { FC } from 'react';
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetHeader,
} from '@repo/ui/sheet';

import { DocsPromptBox } from '@/layouts/ai-docs-layout/docs-prompt-box';

import { DocsEditor } from '../common/docs-editor';
import { DocsWordCount } from '../common/docs-editor/docs-word-count';
import { EditorToolbar } from '../common/editor-toolbar';
import { TitleBar } from '../common/title-bar';

import { useEditorBottomSheet } from './use-editor-bottom-sheet';

interface EditorBottomSheetProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  shouldRenderEditor: boolean;
}

export const EditorBottomSheet: FC<EditorBottomSheetProps> = ({
  isOpen,
  setIsOpen,
  shouldRenderEditor,
}) => {
  const { editor, containerRef, containerWidth } = useEditorBottomSheet({
    isOpen,
    shouldRenderEditor,
  });

  if (!editor) return null;

  return (
    <div>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="bottom"
          className="h-[95vh] w-full rounded-t-2xl p-0 pb-4"
        >
          <SheetHeader className="flex h-16 shrink-0 flex-row items-center justify-between border-b border-b-secondary p-4 text-left">
            <TitleBar>
              <SheetCloseButton />
            </TitleBar>
          </SheetHeader>
          <div className="flex size-full flex-col items-center justify-start gap-4 overflow-hidden p-4">
            <EditorToolbar />
            <div
              ref={containerRef}
              className="mb-[154px] flex size-full flex-col items-center justify-start overflow-auto py-4"
            >
              {shouldRenderEditor && (
                <DocsEditor
                  editor={editor}
                  containerWidth={containerWidth - 32}
                />
              )}
            </div>
            <div className="absolute bottom-4 flex w-full items-center justify-center px-4">
              <div className="flex w-full max-w-[768px] flex-col items-center justify-center gap-3">
                <div className="self-end">
                  <DocsWordCount />
                </div>
                <DocsPromptBox />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
