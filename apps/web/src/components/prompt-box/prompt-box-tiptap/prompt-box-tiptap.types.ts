import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { PropsWithClassName } from '@repo/types/common';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';

import type { PromptBoxSchemaType } from '@/schemas/prompt-box';

export interface PromptBoxTipTapProps extends PropsWithClassName {
  formHook: UseFormReturn<PromptBoxSchemaType>;
  onSubmit: SubmitHandler<PromptBoxSchemaType>;
  onFilePaste: (e: ClipboardEvent) => void;
  currentPromptPreset: ChatPresetEnum | null;
  allowFilesUpload: boolean;
  autoExpand: boolean;
  clearOnSubmit?: boolean;
  showSingleLinePromptBox?: boolean;
}

export type UsePromptBoxTipTapParams = PromptBoxTipTapProps;
