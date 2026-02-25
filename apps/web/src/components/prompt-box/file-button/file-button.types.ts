import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { FilePickerReturnTypes } from 'use-file-picker/types';

import type { ChatFileContent } from '@/types/chat';

export interface FileButtonProps extends Pick<
  FilePickerReturnTypes<string, unknown>,
  'loading' | 'openFilePicker'
> {
  currentPromptPreset: ChatPresetEnum | null;
  prompt: string;
  files: ChatFileContent[];
}
