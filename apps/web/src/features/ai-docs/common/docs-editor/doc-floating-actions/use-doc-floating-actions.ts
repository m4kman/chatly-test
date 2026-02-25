import type { Editor } from '@tiptap/core';
import type z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { findParentNode, posToDOMRect } from '@tiptap/core';
import { NodeSelection } from '@tiptap/pm/state';
import { useCallback, useEffect, useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';

import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';
import { FormSchema } from './doc-floating-actions.types';

export const useDocFloatingActions = (editor: Editor) => {
  const { sendMessage, loading, isChatMode } = useDocsChatContext();
  const { trackDetail } = useDocsChatContext();

  const { hasReachedLimit } = usePromptLimits();

  const formHook = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const promptValue = useWatch({
    control: formHook.control,
    name: PromptBoxSchemaKeys.PROMPT,
  });

  const hasPrompt = useMemo(() => promptValue.trim().length > 0, [promptValue]);

  const hasConsumedCredits = hasReachedLimit(APIEndpointsEnum.DOC_COMPLETIONS);

  const openDialog = useDialogStore((state) => state.openDialog);
  const openDailyLimitDialog = useCallback(() => {
    openDialog(DialogName.DAILY_LIMIT);
  }, [openDialog]);

  const handleAction = useMemo(
    () => (prompt: string, label: string) => {
      if (hasConsumedCredits) {
        openDailyLimitDialog();
        return;
      }

      trackDetail(SessionDetailKey.QUICK_ACTIONS, label);
      sendMessage({
        prompt,
        files: [],
        sendWithSelection: true,
        ephemeral: true,
      });
    },
    [hasConsumedCredits, openDailyLimitDialog, sendMessage, trackDetail]
  );

  const handleSubmitPrompt = useMemo(
    () => (data: z.infer<typeof FormSchema>) => {
      if (hasConsumedCredits) {
        openDailyLimitDialog();
        return;
      }

      const { prompt } = data;
      sendMessage({ prompt, files: [], sendWithSelection: true });
      formHook.reset();
    },
    [formHook, sendMessage, hasConsumedCredits, openDailyLimitDialog]
  );

  const shouldShowFloatingActions = useMemo(() => {
    return ({ editorBubbleMenu }: { editorBubbleMenu: Editor }) => {
      if (editorBubbleMenu.state.selection.empty) return false;

      if (editorBubbleMenu.state.selection instanceof NodeSelection)
        return false;

      const imageContainer = findParentNode(
        (node) =>
          node.type.name === 'resizableImage' ||
          node.type.name === 'image' ||
          node.type.name === 'imageBlock'
      )(editorBubbleMenu.state.selection);

      if (imageContainer) return false;

      const parentNode = findParentNode(
        (node) => node.type.name === 'paragraph' || node.type.name === 'heading'
      )(editorBubbleMenu.state.selection);

      return !!parentNode;
    };
  }, []);

  const getReferencedVirtualElement = useMemo(() => {
    return () => {
      const { from, to } = editor.state.selection;

      const domRect = posToDOMRect(editor.view, from, to);

      return {
        getBoundingClientRect: () => domRect,
        getClientRects: () => [domRect],
      };
    };
  }, [editor.state.selection, editor.view]);

  const clearSelection = useCallback(() => {
    const { to } = editor.state.selection;
    editor.commands.setTextSelection(to);
  }, [editor]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !editor.state.selection.empty) {
        clearSelection();
        formHook.reset();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [editor.state.selection.empty, clearSelection, formHook]);

  return {
    shouldShow: !loading && !isChatMode,
    handleAction,
    handleSubmitPrompt,
    shouldShowFloatingActions,
    getReferencedVirtualElement,
    formHook,
    hasPrompt,
  };
};
