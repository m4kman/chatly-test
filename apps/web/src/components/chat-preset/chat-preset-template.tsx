import type { ChatPresetProps } from './chat-preset.types';
import { ChatPresetEnum } from '@repo/constants/chat-presets';
import { AnalyzeDataPresetIcon } from '@repo/icons/chat-presets/analyze-data-preset';

import { WritePresetIcon } from '@repo/icons/chat-presets/write-preset';
import { ChatPreset } from '.';

const CHAT_PRESETS: ChatPresetProps[] = [
  {
    title: ChatPresetEnum.HELP_ME_WRITE,
    icon: <WritePresetIcon className="size-8" />,
    isLandingPage: true,
  },
  {
    isLandingPage: true,
    title: ChatPresetEnum.ANALYZE_DATA,
    icon: <AnalyzeDataPresetIcon className="size-8" />,
    showProBanner: true,
  },
];

export const ChatPresetTemplate = () => {
  return (
    <div className="flex items-center gap-3">
      {CHAT_PRESETS.map((props) => (
        <ChatPreset key={props.title} {...props} />
      ))}
    </div>
  );
};
