import type { ImageGenModelItem, Model } from '@repo/types/remote-config';
import type { Dispatch, MouseEvent, SetStateAction } from 'react';

export enum ModelSelectionVariant {
  GLOBAL = 'global',
  SYSTEM_RESPONSE = 'systemResponse',
  PROMPT_BOX = 'promptBox',
}

export interface ModelSelectionWrapperProps {
  variant: ModelSelectionVariant;
  isTopBar?: boolean;
  valueChangeHandler?: (value: string) => Promise<void>;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  activeModel: Model | ImageGenModelItem;
}

export interface ModelItemClickHandlerParams {
  event: MouseEvent<HTMLButtonElement>;
  isPro: boolean | undefined;
  name: string;
  model: Model['model'];
  utmParam?: string;
  styleId?: string;
}

export interface ModelSelectionProps extends ModelSelectionWrapperProps {
  currentModelInfo: Model;
  setCurrentModel: (modelName: string) => void;
  models: Model[];
  modelItemClickHandler: (params: ModelItemClickHandlerParams) => void;
  checkProAccessRequirement: (isPro?: boolean) => boolean;
  showDropdownContent: boolean;
}

export type UseModelSelectionParams = Pick<
  ModelSelectionProps,
  'valueChangeHandler' | 'setIsOpen'
>;
