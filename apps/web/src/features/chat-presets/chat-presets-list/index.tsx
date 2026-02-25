import type { FC } from 'react';
import { typedObjectEntries } from '@repo/utils/object';

import { ChatPreset } from '@/components/chat-preset';
import { HorizontalScrollShadowWrapper } from '@/components/horizontal-scroll-shadow-wrapper';
import { useChatPresetsList } from '@/hooks/use-chat-preset-list';

export const ChatPresetsList: FC = () => {
  const { promptPresets, presetItemClickHandler, checkProAccessRequirement } =
    useChatPresetsList();

  return (
    <HorizontalScrollShadowWrapper hideScrollBar size={40}>
      <div className="w-full items-center justify-center tablet:flex">
        <div className="flex w-full items-center gap-x-3 gap-y-4 tablet:flex-wrap tablet:justify-center">
          {typedObjectEntries(promptPresets).map(
            ([presetName, { icon, isPro }]) => (
              <ChatPreset
                key={presetName}
                title={presetName}
                icon={icon}
                showProBanner={checkProAccessRequirement({ isPro })}
                onClick={() => presetItemClickHandler(presetName, isPro)}
              />
            )
          )}
        </div>
      </div>
    </HorizontalScrollShadowWrapper>
  );
};
