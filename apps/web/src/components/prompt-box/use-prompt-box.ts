import type { UsePromptBoxParams } from './prompt-box.types';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useCurrentEditor } from '@tiptap/react';

import { parseAsBoolean, useQueryState } from 'nuqs';

import { useCallback, useEffect, useState } from 'react';
import { useChatContext } from '@/contexts/chat-context';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const usePromptBox = ({
  formHook,
  onSubmit,
  clearOnSubmit,
}: UsePromptBoxParams) => {
  const { editor } = useCurrentEditor();
  const [isModelSelectionOpen, setIsModelSelectionOpen] = useState(false);
  const { currentModelInfo } = useCurrentPageModels();
  const { isWebSearch, setIsWebSearch } = useChatContext();
  const [shouldAnimateBorder, setShouldAnimateBorder] = useState(false);
  const [webSearch, setWebSearch] = useQueryState(
    SEARCH_PARAM_KEYS.IS_WEB_SEARCH,
    parseAsBoolean
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      if (editor) {
        const markdownText = editor.getMarkdown();
        formHook.setValue(PromptBoxSchemaKeys.PROMPT, markdownText, {
          shouldValidate: true,
        });
        formHook.handleSubmit(onSubmit)();

        if (clearOnSubmit) {
          editor.commands.clearContent();
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clearOnSubmit, onSubmit, editor]
  );

  const onContainerClick = useCallback(() => {
    if (editor) {
      editor.commands.focus();
    }
  }, [editor]);

  useEffect(() => {
    if (webSearch) {
      setIsWebSearch(webSearch);
      setShouldAnimateBorder(true);
      const timer = setTimeout(() => {
        setShouldAnimateBorder(false);
        setWebSearch(null);
      }, 1200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [webSearch, setIsWebSearch, setWebSearch]);

  return {
    handleSubmit,
    onContainerClick,
    isModelSelectionOpen,
    setIsModelSelectionOpen,
    currentModelInfo,
    isWebSearch,
    setIsWebSearch,
    shouldAnimateBorder,
  };
};
