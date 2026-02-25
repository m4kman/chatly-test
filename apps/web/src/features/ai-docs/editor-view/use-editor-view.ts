import { useCallback, useEffect, useRef, useState } from 'react';

import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const useEditorView = (shouldRenderEditor: boolean) => {
  const { editor, docsWidth, shouldOpenEditor } = useDocsEditorContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const updateContainerWidth = useCallback(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
    }
  }, []);

  useEffect(() => {
    if (!shouldRenderEditor || !shouldOpenEditor) return undefined;

    updateContainerWidth();

    const resizeObserver = new ResizeObserver(updateContainerWidth);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [shouldRenderEditor, shouldOpenEditor, updateContainerWidth]);

  return {
    editor,
    docsWidth,
    containerWidth,
    containerRef,
    shouldOpenEditor,
  };
};
