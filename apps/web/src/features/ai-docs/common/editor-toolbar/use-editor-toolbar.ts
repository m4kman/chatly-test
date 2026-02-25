import type { NodeWithAttrs } from '@/types/ai-docs';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DOCS_WIDTHS } from '@/constants/docs';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import {
  SessionAction,
  SessionDetailKey,
} from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

import {
  extractCssPropertyFromStyle,
  findCssPropertyFromPosition,
  findCssPropertyInNode,
} from './editor-toolbar.utils';

export const useEditorToolbar = () => {
  const { trackAction, trackDetail } = useDocsChatContext();
  const { editor, setDocsWidth, docsWidth, editorStateVersion } =
    useDocsEditorContext();
  const [isToolbarExpanded, setIsToolbarExpanded] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [shouldshowExpandButton, setshouldshowExpandButton] = useState(false);

  const handleFontSizeChange = useCallback(
    (value: string) => {
      if (!editor) return;
      editor.commands.setFontSize(value);
      trackDetail(SessionDetailKey.FONT_SIZE, Number(value.replace('px', '')));
    },
    [editor, trackDetail]
  );

  const handleUndo = useCallback(() => {
    if (!editor) return;
    editor.commands.undo();
  }, [editor]);

  const handleRedo = useCallback(() => {
    if (!editor) return;
    editor.commands.redo();
  }, [editor]);

  const handleIncreaseIndent = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().indent().run();
    trackAction(SessionAction.INCREASE_INDENT);
  }, [editor, trackAction]);

  const handleDecreaseIndent = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().outdent().run();
    trackAction(SessionAction.DECREASE_INDENT);
  }, [editor, trackAction]);

  const handleBackgroundColorChange = useCallback(
    (color: string) => {
      if (!editor) return;
      if (
        editor.isActive('table') ||
        editor.isActive('tableCell') ||
        editor.isActive('tableHeader')
      ) {
        editor.chain().focus().setCellAttribute('backgroundColor', color).run();
      } else {
        editor.commands.setBackgroundColor(color);
      }
    },
    [editor]
  );

  const handleTextColorChange = useCallback(
    (color: string) => {
      if (!editor) return;
      editor.commands.setColor(color);
    },
    [editor]
  );

  const activeTextColor = useMemo(() => {
    if (!editor) return '#171717';

    const textStyleColor = editor.getAttributes('textStyle')?.color;
    if (textStyleColor) return textStyleColor;

    const { selection } = editor.state;
    const contentNode = selection.content().content.content[0];
    let color = findCssPropertyInNode(contentNode?.toJSON(), 'color');

    if (!color) {
      color = findCssPropertyFromPosition(selection.$from, 'color');
    }

    return color ?? '#171717';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, editorStateVersion]);

  const currentFontSize = useMemo(() => {
    if (!editor) return '12';

    const textStyleFontSize = editor.getAttributes('textStyle')?.fontSize;
    if (textStyleFontSize)
      return textStyleFontSize.toString().replace('px', '');

    const { selection } = editor.state;

    const $pos = selection.$from;
    const marks = $pos.marks();
    const fontSizeFromMarks = marks.reduce<string | null>((found, mark) => {
      if (found) return found;
      if (mark.type.name === 'textStyle' && mark.attrs.fontSize) {
        return mark.attrs.fontSize.toString().replace('px', '');
      }
      if (mark.attrs.style) {
        const fontSizeFromStyle = extractCssPropertyFromStyle(
          mark.attrs.style,
          'font-size'
        );
        if (fontSizeFromStyle) return fontSizeFromStyle.replace('px', '');
      }
      return null;
    }, null);

    if (fontSizeFromMarks) return fontSizeFromMarks;

    const contentNode = selection.content().content.content[0];
    let fontSize = findCssPropertyInNode(
      contentNode?.toJSON() as NodeWithAttrs | null,
      'font-size'
    );

    if (!fontSize) {
      fontSize = findCssPropertyFromPosition(selection.$from, 'font-size');
    }

    return fontSize?.replace('px', '') ?? '12';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, editorStateVersion]);

  const setFontSize = useCallback(
    (value: string) => {
      if (!editor) return;
      editor.commands.setFontSize(value);
    },
    [editor]
  );

  const handleDocWidthChange = useCallback(
    (width: (typeof DOCS_WIDTHS)[number]['value']) => {
      setDocsWidth(width);
      trackDetail(
        SessionDetailKey.ZOOM_USED,
        DOCS_WIDTHS.find((w) => w.value === width)?.label ?? ''
      );
    },
    [setDocsWidth, trackDetail]
  );

  useEffect(() => {
    const toolbarElement = toolbarRef.current;
    if (!toolbarElement) return;

    const updateWidth = () => {
      const toolbarWidth = toolbarElement.offsetWidth || 0;
      setshouldshowExpandButton(toolbarWidth < 1232);
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    resizeObserver.observe(toolbarElement);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return {
    isToolbarExpanded,
    setIsToolbarExpanded,
    shouldshowExpandButton,
    handleFontSizeChange,
    toolbarRef,
    fontSize: currentFontSize,
    setFontSize,
    handleUndo,
    handleRedo,
    disabledUndo: !editor?.can().undo(),
    disabledRedo: !editor?.can().redo(),
    handleDecreaseIndent,
    handleIncreaseIndent,
    handleBackgroundColorChange,
    activeBackroundColor:
      editor?.getAttributes('textStyle').backgroundColor || '#FFFFFF',
    handleTextColorChange,
    activeTextColor,
    handleDocWidthChange,
    docsWidth,
  };
};
