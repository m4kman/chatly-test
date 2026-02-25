import type { PropsWithChildrenAndClassName } from '@repo/types/common';
import type { Dispatch, RefObject, SetStateAction } from 'react';

export interface PromptBoxSettingsProps extends PropsWithChildrenAndClassName {
  settingsOpen: boolean;
  setSettingsOpen: Dispatch<SetStateAction<boolean>>;
  title: string;
}

export type PromptBoxSettingsTriggerProps = {
  settingsButtonRef: RefObject<HTMLButtonElement | null>;
} & Pick<
  PromptBoxSettingsProps,
  'settingsOpen' | 'setSettingsOpen' | 'className'
>;

export type UsePromptBoxSettingsParams = Pick<
  PromptBoxSettingsProps,
  'setSettingsOpen'
>;
