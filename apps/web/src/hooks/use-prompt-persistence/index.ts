'use client';

import type {
  UsePromptPersistenceParams,
  UsePromptPersistenceReturn,
} from './use-prompt-persistence.types';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useWatch } from 'react-hook-form';

import { useIsClient } from 'usehooks-ts';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

import {
  clearPromptDraft,
  getPromptDraft,
  setPromptDraft,
} from '@/utils/prompt-draft';

import { useDebouncedCallback } from '../use-debounced-callback';

const DEBOUNCE_DELAY = 300;

export const usePromptPersistence = ({
  scope,
  chatId,
  isNewChat,
  formHook,
  enabled = true,
}: UsePromptPersistenceParams): UsePromptPersistenceReturn => {
  const isClient = useIsClient();
  const [hasDraft, setHasDraft] = useState(false);

  const skipNextSaveRef = useRef(false);

  const prompt = useWatch({
    name: PromptBoxSchemaKeys.PROMPT,
    control: formHook.control,
    defaultValue: '',
  });

  const files = useWatch({
    name: PromptBoxSchemaKeys.FILES,
    control: formHook.control,
    defaultValue: [],
  });

  const saveDraft = useCallback(() => {
    if (!isClient || !enabled) return;

    setPromptDraft({
      scope,
      chatId,
      isNewChat,
      draft: {
        prompt: prompt ?? '',
        files: files ?? [],
        updatedAt: Date.now(),
      },
    });
  }, [chatId, enabled, files, isClient, isNewChat, prompt, scope]);

  const debouncedSave = useDebouncedCallback(saveDraft, DEBOUNCE_DELAY);

  const clearPersistenceDraft = useCallback(() => {
    if (!isClient) return;

    clearPromptDraft({ scope, chatId, isNewChat });

    if (isNewChat) {
      clearPromptDraft({ scope, isNewChat: true });
    }

    setHasDraft(false);
  }, [chatId, isClient, isNewChat, scope]);

  // Load draft on mount, chatId change, or isNewChat change
  useEffect(() => {
    if (!isClient || !enabled) return;

    skipNextSaveRef.current = true;

    const draft = getPromptDraft({ scope, chatId, isNewChat });

    if (draft) {
      formHook.setValue(PromptBoxSchemaKeys.PROMPT, draft.prompt);
      formHook.setValue(PromptBoxSchemaKeys.FILES, draft.files ?? []);
      setHasDraft(true);
    } else {
      setHasDraft(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, isClient, enabled, isNewChat]);

  // Auto-save draft on changes
  useEffect(() => {
    if (!isClient || !enabled) return;

    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    debouncedSave();
  }, [files, chatId, isClient, isNewChat, prompt, enabled, debouncedSave]);

  return {
    clearPersistenceDraft,
    hasDraft,
  };
};
