import { useCallback, useEffect, useRef, useState } from 'react';

import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const useEditorBottomSheet = ({
  isOpen,
  shouldRenderEditor,
}: {
  isOpen: boolean;
  shouldRenderEditor: boolean;
}) => {
  const { editor } = useDocsEditorContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const updateContainerWidth = useCallback(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
    }
  }, []);

  useEffect(() => {
    if (!isOpen || !shouldRenderEditor) return undefined;

    const timeoutId = setTimeout(updateContainerWidth, 100);

    const resizeObserver = new ResizeObserver(updateContainerWidth);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
    };
  }, [isOpen, shouldRenderEditor, updateContainerWidth]);

  return {
    editor,
    containerRef,
    containerWidth,
  };
};
