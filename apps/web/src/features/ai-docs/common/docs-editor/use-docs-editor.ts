import type { Editor } from '@tiptap/react';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef } from 'react';

import { toast } from '@/components/toast';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useUpdateRevisionMutation } from '@/hooks/use-docs-revisions';
import { DocsRevisionsQueryKeys } from '@/hooks/use-docs-revisions/use-docs-revisions.constant';
import { useUpdateChatThumbnailMutation } from '@/hooks/use-update-chat-thumbnail';

import { isEmptyContent, normalizeContent } from './use-docs-editor.utils';

const AUTO_SAVE_DELAY = 1000;

export const useDocsEditor = (containerWidth: number, editor: Editor) => {
  const { getContent, docsWidth, hasUnsavedChanges, setHasUnsavedChanges } =
    useDocsEditorContext();
  const {
    currentRevision,
    loading,
    id,
    messages,
    hasEditedDoc,
    setHasEditedDoc,
    isChatMode,
    setShowSelectionInPromptBox,
  } = useDocsChatContext();
  const lastSavedContentRef = useRef<string | null>(null);

  const baseWidth = editor.view.dom.offsetWidth;
  const baseHeight = editor.view.dom.offsetHeight;

  const scale =
    docsWidth !== 1 && containerWidth > 0
      ? (containerWidth / baseWidth) * (docsWidth === 0 ? 1 : docsWidth)
      : 1;

  const scaledHeight = baseHeight * scale;

  const selectionElementHtml = useMemo(() => {
    const lastUserMessage = messages.findLast(
      (message) => message.role === 'user'
    );
    return lastUserMessage?.selection_info?.element_html;
  }, [messages]);

  const wrapperStyle = useMemo(
    () =>
      docsWidth !== 1
        ? {
            width: '100%',
            minHeight: scaledHeight,
            display: 'flex',
            justifyContent: docsWidth >= 1 ? 'start' : 'center',
          }
        : {},
    [docsWidth, scaledHeight]
  );

  const scaleStyle = useMemo(
    () =>
      docsWidth !== 1
        ? {
            transform: `scale(${scale})`,
            transformOrigin: docsWidth >= 1 ? 'top left' : 'top center',
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
          }
        : {},
    [docsWidth, scale, baseWidth, baseHeight]
  );

  const { mutateAsync: updateRevisionMutation, isPending: isUpdatingRevision } =
    useUpdateRevisionMutation();

  const {
    updateChatThumbnailMutation: { mutateAsync: updateChatThumbnail },
  } = useUpdateChatThumbnailMutation();

  const queryClient = useQueryClient();

  const revisionId = currentRevision?.id;
  const htmlSnapshot = currentRevision?.html_snapshot;

  const performAutoSave = useCallback(async () => {
    if (!revisionId || !hasUnsavedChanges || isUpdatingRevision) return;

    const content = getContent();

    if (isEmptyContent(content)) return;

    const normalizedContent = normalizeContent(content);
    const normalizedSnapshot = normalizeContent(htmlSnapshot || '');

    if (normalizedContent === normalizedSnapshot) {
      setHasUnsavedChanges(false);
      return;
    }

    if (lastSavedContentRef.current === normalizedContent) {
      setHasUnsavedChanges(false);
      return;
    }

    try {
      if (!hasEditedDoc) {
        setHasEditedDoc(true);
      }
      await updateRevisionMutation({
        revisionId,
        htmlSnapshot: content,
      });

      lastSavedContentRef.current = normalizedContent;
      setHasUnsavedChanges(false);

      await queryClient.invalidateQueries({
        queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS],
      });

      if (editor.view.dom) {
        await updateChatThumbnail({
          chatId: id,
          thumbnail: editor.view.dom,
        });
      }
    } catch {
      lastSavedContentRef.current = null;
    }
  }, [
    htmlSnapshot,
    revisionId,
    hasUnsavedChanges,
    getContent,
    updateRevisionMutation,
    setHasEditedDoc,
    updateChatThumbnail,
    id,
    editor.view.dom,
    hasEditedDoc,
    queryClient,
    setHasUnsavedChanges,
    isUpdatingRevision,
  ]);

  const debouncedAutoSave = useDebouncedCallback(
    performAutoSave,
    AUTO_SAVE_DELAY
  );

  useEffect(() => {
    if (!editor || loading) return undefined;

    const handleUpdate = () => {
      setHasUnsavedChanges(true);
      debouncedAutoSave();
    };

    editor.on('update', handleUpdate);

    return () => {
      editor.off('update', handleUpdate);
    };
  }, [editor, debouncedAutoSave, loading, setHasUnsavedChanges]);

  useEffect(() => {
    lastSavedContentRef.current = null;
    setHasUnsavedChanges(false);
  }, [currentRevision?.id, setHasUnsavedChanges]);

  const handleUpdateRevision = useCallback(
    async (revisionId: string, htmlSnapshot: string) => {
      const normalizedContent = normalizeContent(htmlSnapshot);

      updateRevisionMutation(
        {
          revisionId,
          htmlSnapshot,
        },
        {
          onSuccess: async () => {
            lastSavedContentRef.current = normalizedContent;
            setHasUnsavedChanges(false);
            toast.success('Saved successfully');
            await queryClient.invalidateQueries({
              queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS],
            });
            await updateChatThumbnail({
              chatId: id,
              thumbnail: editor.view.dom,
            });
          },
          onError: () => {
            toast.error('Failed to save');
          },
        }
      );
    },
    [
      updateRevisionMutation,
      queryClient,
      id,
      editor.view.dom,
      updateChatThumbnail,
      setHasUnsavedChanges,
    ]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        if (
          !hasUnsavedChanges ||
          !currentRevision ||
          isUpdatingRevision ||
          loading
        )
          return;

        const content = getContent();
        if (isEmptyContent(content)) return;

        const normalizedContent = normalizeContent(content);
        const normalizedSnapshot = normalizeContent(
          currentRevision.html_snapshot || ''
        );

        if (normalizedContent === normalizedSnapshot) {
          setHasUnsavedChanges(false);
          return;
        }

        if (lastSavedContentRef.current === normalizedContent) {
          setHasUnsavedChanges(false);
          return;
        }

        handleUpdateRevision(currentRevision.id, content);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    currentRevision,
    getContent,
    handleUpdateRevision,
    hasUnsavedChanges,
    setHasUnsavedChanges,
    isUpdatingRevision,
    loading,
  ]);

  useEffect(() => {
    if (!selectionElementHtml || !loading) return undefined;

    const parser = new DOMParser();
    const parsedDoc = parser.parseFromString(selectionElementHtml, 'text/html');
    const selectionElements = parsedDoc.body.querySelectorAll(
      'p, h1, h2, h3, h4, h5, h6, li, blockquote'
    );

    const selectionTexts = new Set<string>();
    selectionElements.forEach((el) => {
      const text = el.textContent?.trim();
      if (text) selectionTexts.add(text);
    });

    const editorDom = editor.view.dom;
    const editorElements = editorDom.querySelectorAll(
      'p, h1, h2, h3, h4, h5, h6, li, blockquote'
    );
    const matchedElements: Element[] = [];

    editorElements.forEach((el) => {
      const text = el.textContent?.trim();
      if (text && selectionTexts.has(text)) {
        el.classList.add('bg-surface-brand');
        matchedElements.push(el);
      }
    });

    return () => {
      matchedElements.forEach((el) => {
        el.classList.remove('bg-surface-brand');
      });
    };
  }, [selectionElementHtml, loading, editor.view.dom]);

  useEffect(() => {
    if (!editor || !isChatMode) return undefined;

    const handleSelectionUpdate = () => {
      const { from, to } = editor.state.selection;
      const hasSelection = from !== to;
      setShowSelectionInPromptBox(hasSelection);
    };

    editor.on('selectionUpdate', handleSelectionUpdate);

    return () => {
      editor.off('selectionUpdate', handleSelectionUpdate);
    };
  }, [editor, isChatMode, setShowSelectionInPromptBox]);

  return {
    loading,
    docsWidth,
    hasEditedDoc,
    wrapperStyle,
    scaleStyle,
    showSekeleton: loading && isEmptyContent(getContent()),
    isChatMode,
  };
};
