import type { Margin } from './use-margin.types';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';

import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { getPaddingInRem } from './use-margin.utils';

export const useMarginMenu = () => {
  const { editor, getContent } = useDocsEditorContext();
  const { trackDetail } = useDocsChatContext();
  const content = getContent();

  const el = useMemo(() => {
    if (!editor) return null;

    return editor.view.dom.firstElementChild as HTMLElement | null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, content]);

  const [margin, setMargin] = useState<Margin>({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });

  const handleMarginChange = useCallback(
    (value: number, side: keyof Margin) => {
      if (!el || !editor) return;

      const pos = 0;
      const node = editor.state.doc.nodeAt(pos);

      if (node && node.type.name === 'divStyles') {
        const currentStyle = node.attrs.style || '';
        const dummy = document.createElement('div');
        dummy.style.cssText = currentStyle;
        dummy.style.setProperty(`padding-${side}`, `${value}rem`, 'important');
        const newStyle = dummy.style.cssText;

        const tr = editor.state.tr;
        tr.setNodeMarkup(pos, undefined, { ...node.attrs, style: newStyle });
        editor.view.dispatch(tr);
      } else {
        el.style.setProperty(`padding-${side}`, `${value}rem`, 'important');
      }

      setMargin((prev) => ({ ...prev, [side]: value }));
    },

    [el, editor]
  );

  useEffect(() => {
    if (!editor || !el) return;
    const newMargin = getPaddingInRem(el, 16);
    setMargin(newMargin);

    trackDetail(SessionDetailKey.MARGIN, [
      newMargin.top,
      newMargin.bottom,
      newMargin.left,
      newMargin.right,
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, el]);
  return {
    margin,
    handleMarginChange,
  };
};
