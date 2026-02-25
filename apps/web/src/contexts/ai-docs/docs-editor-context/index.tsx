import type { FC, PropsWithChildren } from 'react';
import type {
  DocsEditorContextState,
  DocsWidthValue,
  DocumentMetadata,
} from './docs-editor-context.types';
import { DOMSerializer } from '@tiptap/pm/model';
import { useEditor } from '@tiptap/react';

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  DOCS_EDITOR_SHORTCUT_KEYS,
  DocumentFormat,
  EDITOR_DEFAULT_CONTENT,
} from '@/constants/docs';
import {
  EDITOR_BASE_STYLES,
  EDITOR_DEFAULT_CLASSES,
  EDITOR_DEFAULT_STYLES,
} from './docs-editor-context.constants';
import { DOCS_EDITOR_EXTENSIONS } from './docs-editor-context.extensions';
import {
  clearEditorHistory,
  exportHTML,
  exportPDF,
  getWordCount,
  handleArrowKeysDown,
} from './docs-editor-context.utils';

const DocsEditorContext = createContext<DocsEditorContextState | undefined>(
  undefined
);

export const DocsEditorProvider: FC<PropsWithChildren> = ({ children }) => {
  const [editorStateVersion, setEditorStateVersion] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [documentStyles, setDocumentStyles] = useState<DocumentMetadata | null>(
    null
  );
  const [isDownloading, setIsDownloading] = useState(false);
  const documentMetadataRef = useRef<DocumentMetadata | null>(null);
  const [docsWidth, setDocsWidth] = useState<DocsWidthValue>(1);
  const [shouldOpenEditor, setShouldOpenEditor] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const editor = useEditor({
    extensions: DOCS_EDITOR_EXTENSIONS,
    immediatelyRender: false,
    editable: true,
    content: EDITOR_DEFAULT_CONTENT,
    autofocus: true,
    editorProps: {
      attributes: {
        class: EDITOR_DEFAULT_CLASSES,
        style: EDITOR_DEFAULT_STYLES,
      },
      handleKeyDown: handleArrowKeysDown,
    },
    onUpdate: ({ editor: updatedEditor }) => {
      if (updatedEditor.isEmpty) {
        const { selection } = updatedEditor.state;
        const { $head } = selection;
        const parent = $head.parent;

        if (parent.type.name === 'paragraph') {
          requestAnimationFrame(() => {
            updatedEditor.commands.setContent(EDITOR_DEFAULT_CONTENT);
          });
        }
      }
    },
  });

  const setContent = useCallback(
    (content: string) => {
      if (!editor) return;

      if (!content || content.trim() === '') {
        documentMetadataRef.current = null;
        setDocumentStyles(null);
        editor.setOptions({
          editorProps: {
            attributes: {
              style: EDITOR_BASE_STYLES,
            },
          },
        });
        editor.commands.setContent('');
        clearEditorHistory(editor);
        return;
      }

      const trimmedContent = content.trim();
      const isFullDocument =
        trimmedContent.startsWith('<!DOCTYPE') ||
        (trimmedContent.startsWith('<html') &&
          trimmedContent.includes('</html>'));

      if (isFullDocument) {
        try {
          let doctype: string | null = null;
          const doctypeMatch = trimmedContent.match(/<!DOCTYPE[^>]*>/i);
          if (doctypeMatch) {
            doctype = doctypeMatch[0];
          }

          const parser = new DOMParser();
          const doc = parser.parseFromString(content, 'text/html');

          const htmlElement = doc.documentElement;
          const htmlAttributes = Array.from(htmlElement.attributes)
            .filter((attr) => attr.name !== 'style')
            .map((attr) => `${attr.name}="${attr.value}"`)
            .join(' ');
          const htmlStyle = htmlElement.getAttribute('style') || '';

          const headElement = doc.head;
          const headContent = headElement.innerHTML;

          const bodyElement = doc.body;
          const bodyAttributes = Array.from(bodyElement.attributes)
            .filter((attr) => attr.name !== 'style')
            .map((attr) => `${attr.name}="${attr.value}"`)
            .join(' ');
          const bodyStyle = bodyElement.getAttribute('style') || '';

          const metadata: DocumentMetadata = {
            doctype,
            htmlAttributes,
            headContent,
            bodyAttributes,
            htmlStyle,
            bodyStyle,
          };
          documentMetadataRef.current = metadata;
          setDocumentStyles(metadata);

          const bodyContent = bodyElement.innerHTML;

          editor.setOptions({
            editorProps: {
              attributes: {
                style: bodyStyle,
              },
            },
          });

          editor.commands.setContent(bodyContent);
          clearEditorHistory(editor);
        } catch {
          documentMetadataRef.current = null;
          setDocumentStyles(null);
          editor.setOptions({
            editorProps: {
              attributes: {
                style: EDITOR_BASE_STYLES,
              },
            },
          });
          editor.commands.setContent(content);
          clearEditorHistory(editor);
        }
      } else {
        documentMetadataRef.current = null;
        setDocumentStyles(null);
        editor.setOptions({
          editorProps: {
            attributes: {
              style: EDITOR_BASE_STYLES,
            },
          },
        });
        editor.commands.setContent(content);
        clearEditorHistory(editor);
      }
      if (content !== EDITOR_DEFAULT_CONTENT && !shouldOpenEditor) {
        setShouldOpenEditor(true);
      }
    },
    [editor, shouldOpenEditor]
  );

  const setEditable = useCallback(
    (editable: boolean) => {
      if (!editor) return;
      editor.setOptions({
        editable,
      });
    },
    [editor]
  );

  const getContent = useCallback(() => {
    if (!editor) return '';

    const bodyContent = editor.getHTML();
    const metadata = documentMetadataRef.current;

    if (metadata) {
      const doctype = metadata.doctype || '<!DOCTYPE html>';

      let htmlOpen = '<html';
      if (metadata.htmlAttributes) {
        htmlOpen += ` ${metadata.htmlAttributes}`;
      }
      if (metadata.htmlStyle) {
        htmlOpen += ` style="${metadata.htmlStyle}"`;
      }
      htmlOpen += '>';

      const htmlClose = '</html>';
      const headOpen = '<head>';
      const headClose = '</head>';
      const headContent = metadata.headContent || '';

      let bodyOpen = '<body';
      if (metadata.bodyAttributes) {
        bodyOpen += ` ${metadata.bodyAttributes}`;
      }
      if (metadata.bodyStyle) {
        bodyOpen += ` style="${metadata.bodyStyle}"`;
      }
      bodyOpen += '>';

      const bodyClose = '</body>';

      return `${doctype}\n${htmlOpen}\n${headOpen}\n${headContent}\n${headClose}\n${bodyOpen}\n${bodyContent}\n${bodyClose}\n${htmlClose}`;
    }

    return bodyContent;
  }, [editor]);

  const exportDoc = useCallback(
    async ({
      format,
      docName,
    }: {
      format: DocumentFormat;
      docName: string;
    }) => {
      if (!editor) return;
      setIsDownloading(true);
      if (format === DocumentFormat.PDF) {
        await exportPDF(editor, docName);
      } else {
        await exportHTML(docName, getContent());
      }
      setIsDownloading(false);
    },
    [editor, getContent]
  );

  const getCurrentSelectionInfo = useCallback(() => {
    if (!editor) return { text: '', element_html: '' };

    const { state } = editor;
    const { selection } = state;
    const { from, to } = selection;

    const text = state.doc.textBetween(from, to);

    let elementHtml = '';

    if (from !== to) {
      const $from = state.doc.resolve(from);

      let depth = $from.depth;
      while (depth > 0) {
        const node = $from.node(depth);
        if (node.type.isBlock && node.type.name !== 'doc') {
          const tempDiv = document.createElement('div');
          const fragment = DOMSerializer.fromSchema(state.schema).serializeNode(
            node
          );
          tempDiv.appendChild(fragment);
          elementHtml = tempDiv.innerHTML;
          break;
        }
        depth--;
      }

      if (!elementHtml) {
        const slice = state.doc.slice(from, to);
        const tempDiv = document.createElement('div');
        const fragment = DOMSerializer.fromSchema(
          state.schema
        ).serializeFragment(slice.content);
        tempDiv.appendChild(fragment);
        elementHtml = tempDiv.innerHTML;
      }
    }

    return { text, element_html: elementHtml };
  }, [editor]);

  useEffect(() => {
    if (!editor) {
      return;
    }

    const update = () => {
      setEditorStateVersion((v) => v + 1);
      setWordCount(getWordCount(editor));
    };

    editor.on('transaction', update);

    return () => {
      editor.off('transaction', update);
    };
  }, [editor]);

  useEffect(() => {
    if (!documentStyles) return;

    const injectedElements: (HTMLStyleElement | HTMLLinkElement)[] = [];

    if (documentStyles.htmlStyle) {
      const cssVars = documentStyles.htmlStyle
        .split(';')
        .filter((decl) => decl.trim().startsWith('--'))
        .map((decl) => decl.trim())
        .filter(Boolean);

      if (cssVars.length > 0) {
        const existing = document.getElementById('docs-editor-css-vars');
        if (existing) {
          existing.remove();
        }

        const cssVarsStyle = document.createElement('style');
        cssVarsStyle.id = 'docs-editor-css-vars';
        const formattedVars = cssVars.map((decl) => {
          return decl.trim().endsWith(';') ? decl.trim() : `${decl.trim()};`;
        });
        cssVarsStyle.textContent = `
          :root {
            ${formattedVars.join('\n            ')}
          }
          .docs-tiptap {
            ${formattedVars.join('\n            ')}
          }
        `;
        document.head.appendChild(cssVarsStyle);
        injectedElements.push(cssVarsStyle);
      }
    }

    if (documentStyles.headContent) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = documentStyles.headContent;

      const linkElements = Array.from(tempDiv.querySelectorAll('link'));
      linkElements.forEach((linkEl) => {
        const href = linkEl.getAttribute('href');

        if (
          href &&
          (href.includes('fonts.googleapis.com') ||
            href.includes('fonts.gstatic.com'))
        ) {
          const existingLink = document.querySelector(`link[href="${href}"]`);
          if (!existingLink) {
            const newLink = document.createElement('link');

            Array.from(linkEl.attributes).forEach((attr) => {
              newLink.setAttribute(attr.name, attr.value);
            });

            newLink.setAttribute('data-docs-editor-font', 'true');
            document.head.appendChild(newLink);
            injectedElements.push(newLink);
          }
        }
      });
    }

    return () => {
      injectedElements.forEach((element) => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
    };
  }, [documentStyles]);

  useEffect(() => {
    if (!editor) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!editor.view.hasFocus()) return;

      const hasCmdOrCtrl = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();

      if (hasCmdOrCtrl && DOCS_EDITOR_SHORTCUT_KEYS.includes(key)) {
        event.stopPropagation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [editor]);

  const editorContextValue = useMemo(
    () => ({
      editor,
      wordCount,
      setContent,
      editorStateVersion,
      setEditable,
      getContent,
      exportDoc,
      getCurrentSelectionInfo,
      setDocsWidth,
      docsWidth,
      isDownloading,
      shouldOpenEditor,
      setShouldOpenEditor,
      hasUnsavedChanges,
      setHasUnsavedChanges,
    }),
    [
      editor,
      wordCount,
      setContent,
      editorStateVersion,
      setEditable,
      getContent,
      exportDoc,
      getCurrentSelectionInfo,
      docsWidth,
      isDownloading,
      shouldOpenEditor,
      setShouldOpenEditor,
      hasUnsavedChanges,
    ]
  );

  return (
    <DocsEditorContext value={editorContextValue}>{children}</DocsEditorContext>
  );
};

export const useDocsEditorContext = () => {
  const context = use(DocsEditorContext);
  if (!context) {
    throw new Error(
      'useDocsEditorContext must be used within a DocsEditorProvider'
    );
  }
  return context;
};
