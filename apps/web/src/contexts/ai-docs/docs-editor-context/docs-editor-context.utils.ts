import type { Editor } from '@tiptap/core';
import type { EditorView } from '@tiptap/pm/view';
import { EditorState } from '@tiptap/pm/state';

import { toast } from '@/components/toast';

import {
  ARROW_KEYS,
  PRINT_FRAME_STYLES,
} from './docs-editor-context.constants';

export const preparePrintFrame = (
  docName: string,
  contentClone: HTMLElement,
  globalStyles: string
) => {
  return `
  <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>${docName}</title>
          ${globalStyles}
          <style>
            ${PRINT_FRAME_STYLES}
          </style>
        </head>
        <body>
          <div class="print-container">
            ${contentClone.outerHTML}
          </div>
        </body>
      </html>`;
};

/**
 * Export the document as a PDF
 * @param editor - The editor instance
 * @param docName - The name of the document
 */
export const exportPDF = async (editor: Editor, docName: string) => {
  if (!editor) return;

  const editorElement: HTMLElement | null =
    editor.view.dom.closest('.docs-tiptap');
  if (!editorElement) {
    toast.error('Failed to find editor element');
    return;
  }

  const { from, to } = editor.state.selection;
  const hadSelection = from !== to;

  let iframe: HTMLIFrameElement | null = null;

  const cleanup = () => {
    if (iframe && iframe.parentNode) {
      iframe.remove();
    }
    if (hadSelection) {
      try {
        editor.commands.setTextSelection({ from, to });
      } catch {}
    }
  };

  try {
    if (hadSelection) {
      editor.commands.setTextSelection(0);
    }

    iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.width = '1px';
    iframe.style.height = '1px';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!iframeDoc) {
      throw new Error('Failed to create print frame');
    }

    const styleSheets = Array.from(document.styleSheets);
    let globalStyles = '';
    styleSheets.forEach((sheet) => {
      try {
        if (sheet.href) {
          globalStyles += `<link rel="stylesheet" href="${sheet.href}" />`;
        } else if (sheet.cssRules) {
          const rules = Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join('\n');
          globalStyles += `<style>${rules}</style>`;
        }
      } catch {}
    });

    const contentClone = editorElement.cloneNode(true) as HTMLElement;

    iframeDoc.open();
    // TODO: @faiq solve this warning
    iframeDoc.write(preparePrintFrame(docName, contentClone, globalStyles));
    iframeDoc.close();

    try {
      await iframe.contentDocument?.fonts?.ready;
    } catch {}

    if (iframe.contentWindow) {
      const win = iframe.contentWindow;
      win.focus();
      win.addEventListener('afterprint', cleanup, { once: true });
      win.print();
    }

    setTimeout(() => {
      if (iframe?.parentNode) {
        cleanup();
      }
    }, 3000);
  } catch {
    toast.error('Failed to export PDF');
    cleanup();
  }
};

/**
 * Export the document as a HTML
 * @param docName - The name of the document
 * @param html - The HTML content of the document
 */
export const exportHTML = async (docName: string, html: string) => {
  if (!html) {
    toast.error('Failed to find editor element');
    return;
  }

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${docName}.html`;
  a.click();
  URL.revokeObjectURL(url);
  toast.success('Document exported as HTML');
};

/**
 * Clear the editor history
 * @param editor - The editor instance
 */
export const clearEditorHistory = (editor: Editor) => {
  const newState = EditorState.create({
    doc: editor.state.doc,
    plugins: editor.state.plugins,
  });
  editor.view.updateState(newState);
};
/**
 * Handle arrow keys down
 * @param view - The editor view
 * @param event - The keyboard event
 */
export const handleArrowKeysDown = (view: EditorView, event: KeyboardEvent) => {
  if (!ARROW_KEYS.includes(event.key)) {
    return false;
  }

  const { selection } = view.state;
  const { $from } = selection;
  let divStylesDepth = -1;

  for (let d = $from.depth; d > 0; d--) {
    if ($from.node(d).type.name === 'divStyles') {
      divStylesDepth = d;
      break;
    }
  }

  if (divStylesDepth === -1) return false;

  if (event.key === 'ArrowUp') {
    const isAtTop = view.endOfTextblock('up');
    if (isAtTop && $from.index(divStylesDepth) === 0) {
      return true;
    }
  }

  if (event.key === 'ArrowDown') {
    const isAtBottom = view.endOfTextblock('down');
    if (
      isAtBottom &&
      $from.index(divStylesDepth) === $from.node(divStylesDepth).childCount - 1
    ) {
      return true;
    }
  }

  if (event.key === 'ArrowLeft') {
    if ($from.pos === $from.start(divStylesDepth) + 1) {
      return true;
    }
  }

  if (event.key === 'ArrowRight') {
    if ($from.pos === $from.end(divStylesDepth) - 1) {
      return true;
    }
  }

  return false;
};

export const getWordCount = (editor: Editor) => {
  const { selection } = editor.state;
  const { from, to } = selection;
  const text = editor.state.doc.textBetween(from, to, ' ');

  const hasSelection = from !== to;

  if (hasSelection && text.trim().length > 0) {
    const words = text
      .trim()
      .split(/\s+/)
      .filter((w) => w !== '').length;
    return words;
  }
  const words = editor.storage.characterCount?.words() ?? 0;
  return words;
};
