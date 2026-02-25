import type { MouseEvent } from 'react';
import type { UsePromptBoxSettingsParams } from './prompt-box-settings.types';

import { waitForTransitions } from '@repo/utils/animations';

import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const createPromptBoxSettingsHandlers = ({
  setSettingsOpen,
}: UsePromptBoxSettingsParams) => {
  const handleSettingsBtnClick = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const transitioningElement = document.getElementById(
      PromptBoxSchemaKeys.PROMPT
    );
    if (transitioningElement !== null) {
      await waitForTransitions(transitioningElement);
    }
    setSettingsOpen((prev) => !prev);
  };

  return {
    handleSettingsBtnClick,
  };
};
