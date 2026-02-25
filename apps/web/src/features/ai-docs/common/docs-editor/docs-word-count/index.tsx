import type { FC } from 'react';

import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const DocsWordCount: FC = () => {
  const { wordCount } = useDocsEditorContext();

  return (
    <div className="z-50 flex h-8 w-fit items-center gap-2.5 rounded-2xl bg-primary px-3 py-2 text-xs text-tertiary shadow-sm">
      <p className="text-label-xs font-medium text-tertiary">
        {wordCount} {wordCount === 1 ? 'word' : 'words'}
      </p>
    </div>
  );
};
