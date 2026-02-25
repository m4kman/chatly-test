import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { Model } from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

export interface Provider {
  name: string;
  image: string;
}

export interface ChatConfigContextState {
  defaultModel: Model;
  currentModelInfo: Model;
  currentPromptPreset: ChatPresetEnum | null;
  setCurrentPromptPreset: Dispatch<SetStateAction<ChatPresetEnum | null>>;
  setCurrentModel: (modelName: string) => void;
  getModelInfo: (model: string) => Model;
  getModelInfoByName: (modelName: string) => Model;
  resetChatStates: () => void;
  isModelPageChat: boolean;
  setIsModelPageChat: Dispatch<SetStateAction<boolean>>;
  isLandingPageChat: boolean;
  setIsLandingPageChat: Dispatch<SetStateAction<boolean>>;
  providers: Provider[];
}

export type ModelInfoMap = Record<string, Model>;
