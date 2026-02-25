'use client';

import type { FC } from 'react';

import { ChatPresetsList } from './chat-presets-list';
import { PresetsWrapper } from './presets-wrapper';
import { SuggestionItemsList } from './suggestion-items-list';

export const ChatPresets: FC = () => {
  return (
    <div className="relative w-full max-w-[768px]">
      <SuggestionItemsList />
      <PresetsWrapper>
        <ChatPresetsList />
      </PresetsWrapper>
    </div>
  );
};
