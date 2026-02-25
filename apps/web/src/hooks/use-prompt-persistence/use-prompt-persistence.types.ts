import type { FeatureList } from '@repo/constants/features';
import type { UseFormReturn } from 'react-hook-form';

import type { PromptBoxSchemaType } from '@/schemas/prompt-box';

export interface UsePromptPersistenceParams {
  scope: FeatureList;
  chatId: string | undefined;
  isNewChat: boolean;
  formHook: UseFormReturn<PromptBoxSchemaType>;
  enabled?: boolean;
}

export interface UsePromptPersistenceReturn {
  clearPersistenceDraft: () => void;
  hasDraft: boolean;
}
