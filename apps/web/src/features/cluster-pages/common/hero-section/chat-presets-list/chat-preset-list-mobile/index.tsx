import type { FC } from 'react';
import type { HeroSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ChatPresetEnum } from '@repo/constants/chat-presets';
import { ChatPreset } from '@/components/chat-preset';
import { CHAT_PRESET_ICONS } from '@/features/chat-presets/chat-presets.constants';
import { useChatPresetsList } from '@/hooks/use-chat-preset-list';

export const ChatPresetListMobile: FC<Pick<HeroSection, 'presets'>> = ({
  presets,
}) => {
  const { presetItemClickHandler, checkProAccessRequirement } =
    useChatPresetsList();
  return (
    <div className="flex items-center justify-center gap-3 overflow-hidden tablet:hidden tablet:gap-6">
      {presets?.slice(0, 3)?.map(({ title, isPro, id }) => (
        <ChatPreset
          isLandingPage
          key={id}
          title={ChatPresetEnum[title]}
          icon={CHAT_PRESET_ICONS[ChatPresetEnum[title]]}
          showProBanner={checkProAccessRequirement({ isPro: !!isPro })}
          onClick={() => presetItemClickHandler(ChatPresetEnum[title], !!isPro)}
        />
      ))}
    </div>
  );
};
