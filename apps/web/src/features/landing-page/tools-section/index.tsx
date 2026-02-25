import type { FC } from 'react';

import { ChatMockup } from '@/features/landing-page/tools-section/chat-mockup';
import { MOCKUP_DATA } from '@/features/landing-page/tools-section/tools-section.constants';

export const ToolsSection: FC = () => (
  <div id="use-cases" className="flex flex-col gap-y-24">
    {MOCKUP_DATA.map((data, index) => (
      <ChatMockup key={data.title} index={index} {...data} />
    ))}
  </div>
);
