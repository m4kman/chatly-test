import type { FC } from 'react';

import type { HeroSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ChatPresetListDesktop } from './chat-preset-list-desktop';
import { ChatPresetListMobile } from './chat-preset-list-mobile';

export const ChatPresetList: FC<Pick<HeroSection, 'presets'>> = ({
  presets,
}) => {
  return (
    <>
      <ChatPresetListDesktop presets={presets} />
      <ChatPresetListMobile presets={presets} />
    </>
  );
};
