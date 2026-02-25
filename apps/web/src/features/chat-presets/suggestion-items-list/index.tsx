import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { motion } from 'motion/react';

import { useChatConfigContext } from '@/contexts/chat-config-context';

import { useUtmModel } from '@/hooks/use-utm-model';
import { SuggestionItem } from './suggestion-item';

export const SuggestionItemsList: FC = () => {
  const { currentPromptPreset, currentModelInfo } = useChatConfigContext();
  const { isUtmModelFlow } = useUtmModel();
  const storePromptPresets = useRemoteConfigStoreContext(
    (state) => state.promptPresets
  );
  const promptPresets = isUtmModelFlow
    ? currentModelInfo.presets
    : storePromptPresets;

  if (!currentPromptPreset) {
    return null;
  }
  const currentPreset = promptPresets[currentPromptPreset];

  return (
    <motion.div
      className="absolute top-0 left-0 z-50 flex w-full flex-col px-2 pt-3 tablet:px-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {currentPreset.prompts.map(({ compactPrompt, detailedPrompt }, index) => {
        return (
          <motion.div
            key={compactPrompt}
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.1 * index }}
            className="border-t border-primary-hover first-of-type:border-transparent hover:border-transparent active:border-transparent hover:[&+div]:border-transparent"
          >
            <SuggestionItem
              text={compactPrompt}
              initialPrompt={currentPreset.promptText}
              currentPromptPreset={currentPromptPreset}
              detailedPrompt={detailedPrompt}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
};
