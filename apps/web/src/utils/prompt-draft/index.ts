import type {
  CommonPromptDraftParams,
  PromptDraft,
  SetPromptDraftParams,
} from './prompt-draft.types';
import {
  PROMPT_DRAFT_PREFIX,
  PROMPT_DRAFT_SIZE_LIMIT,
} from './prompt-draft.constants';

const buildPromptDraftKey = ({
  scope,
  chatId,
  isNewChat,
}: CommonPromptDraftParams) => {
  const suffix = isNewChat || !chatId ? 'new' : chatId;
  return `${PROMPT_DRAFT_PREFIX}-${scope}-${suffix}`;
};

export const getPromptDraft = ({
  scope,
  chatId,
  isNewChat,
}: CommonPromptDraftParams): PromptDraft | undefined => {
  const key = buildPromptDraftKey({ scope, chatId, isNewChat });

  try {
    const serialized = localStorage.getItem(key);
    if (!serialized) return undefined;

    const parsed = JSON.parse(serialized);
    if (typeof parsed !== 'object' || parsed === null) return undefined;

    const prompt = typeof parsed.prompt === 'string' ? parsed.prompt : '';
    const files = Array.isArray(parsed.files) ? parsed.files : [];

    if (prompt.trim() === '' && files.length === 0) {
      localStorage.removeItem(key);
      return undefined;
    }

    return {
      prompt,
      files,
      updatedAt:
        typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return undefined;
  }
};

export const clearPromptDraft = ({
  scope,
  chatId,
  isNewChat,
}: CommonPromptDraftParams) => {
  const key = buildPromptDraftKey({ scope, chatId, isNewChat });

  try {
    localStorage.removeItem(key);
  } catch {
    // Silently fail on localStorage errors
  }
};

export const setPromptDraft = ({
  scope,
  chatId,
  isNewChat,
  draft,
}: SetPromptDraftParams) => {
  const key = buildPromptDraftKey({
    scope,
    chatId,
    isNewChat,
  });
  const hasContent = draft.prompt.trim() !== '' || draft.files.length > 0;

  if (!hasContent) {
    clearPromptDraft({ scope, chatId, isNewChat });
    return;
  }

  try {
    const serialized = JSON.stringify({
      prompt: draft.prompt,
      files: draft.files,
      updatedAt: draft.updatedAt ?? Date.now(),
    });

    if (serialized.length > PROMPT_DRAFT_SIZE_LIMIT) {
      return;
    }

    localStorage.setItem(key, serialized);
  } catch {
    // Silently fail on localStorage errors (e.g., quota exceeded)
  }
};
