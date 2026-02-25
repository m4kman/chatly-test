import type { FeatureList } from '@repo/constants/features';

import type { ChatFileContent } from '@/types/chat';

export interface PromptDraft {
  prompt: string;
  files: ChatFileContent[];
  updatedAt: number;
}

export interface CommonPromptDraftParams {
  scope: FeatureList;
  chatId?: string;
  isNewChat?: boolean;
}

export interface SetPromptDraftParams extends CommonPromptDraftParams {
  draft: PromptDraft;
}
