import type { ChatPresetEnum } from '@repo/constants/chat-presets';

export interface SuggestionItemProps {
  text: string;
  initialPrompt: string;
  currentPromptPreset: ChatPresetEnum;
  detailedPrompt: string;
}
