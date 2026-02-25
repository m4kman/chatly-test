import type {
  ImageGenAspectRatioItem,
  ImageGenModelItem,
} from '@repo/types/remote-config';
import type { Dispatch, SetStateAction } from 'react';

export interface ImageGenConfigContextState {
  spotlight: boolean;
  setSpotlight: Dispatch<SetStateAction<boolean>>;
  currentImageGenModel: ImageGenModelItem;
  currentImageGenMessageId: string;
  autoModel: ImageGenModelItem | undefined;
  setCurrentImageGenMessageId: Dispatch<SetStateAction<string>>;
  settingsOpen: boolean;
  setSettingsOpen: Dispatch<SetStateAction<boolean>>;
  currentAspectRatio: ImageGenAspectRatioItem;
  setCurrentAspectRatio: Dispatch<SetStateAction<ImageGenAspectRatioItem>>;
  setCurrentImageGenModel: Dispatch<SetStateAction<ImageGenModelItem>>;
  aspectRatiosList: ImageGenAspectRatioItem[];
  getModelNameByStyleIdForAnalytics: (styleId: string) => string;
}
