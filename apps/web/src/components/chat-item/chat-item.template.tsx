import type { FC } from 'react';
import { FeatureList } from '@repo/constants/features';

import { ChatItem } from '@/components/chat-item';

export const ChatItemTemplate: FC = () => {
  return (
    <div className="w-[230px]">
      <ChatItem
        chatId="1"
        title="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam, magnam!"
        group="Today"
        isPinned={false}
        feature={FeatureList.AI_CHAT}
      />
    </div>
  );
};
