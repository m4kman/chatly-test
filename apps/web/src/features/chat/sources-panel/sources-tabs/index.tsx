import type { FC } from 'react';
import type { SystemSearchToolResult } from '@/types/chat';
import {
  AnimatedTabsTrigger,
  Tabs,
  TabsContent,
  TabsList,
} from '@repo/ui/tabs';

import { useState } from 'react';

import { CitationsTab } from '../citations-tab';
import { ImagesTab } from '../images-tab';
import { VideosTab } from '../videos-tab';

import { SOURCES_TABS } from './sources-tabs.constants';

interface SourcesTabsProps {
  sources: SystemSearchToolResult;
}

export const SourcesTabs: FC<SourcesTabsProps> = ({ sources }) => {
  const [selectedTab, setSelectedTab] = useState(SOURCES_TABS.CITATIONS);

  return (
    <Tabs
      defaultValue={SOURCES_TABS.CITATIONS}
      onValueChange={setSelectedTab}
      className="flex h-full flex-col gap-2 overflow-hidden"
    >
      <TabsList className="jusitfy-start flex shrink-0 justify-start gap-1 border-none">
        {Object.values(SOURCES_TABS).map((tab) => (
          <AnimatedTabsTrigger
            value={tab}
            key={tab}
            layoutId="sources-tabs"
            isActive={selectedTab === tab}
            variant="secondary-variant"
          >
            {tab}
          </AnimatedTabsTrigger>
        ))}
      </TabsList>
      <TabsContent
        value={SOURCES_TABS.CITATIONS}
        className="scrollbar-none min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
      >
        <CitationsTab citations={sources.web_results ?? []} />
      </TabsContent>
      <TabsContent
        value={SOURCES_TABS.IMAGES}
        className="scrollbar-none min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
      >
        <ImagesTab images={sources.image_results ?? []} />
      </TabsContent>
      <TabsContent
        value={SOURCES_TABS.VIDEOS}
        className="scrollbar-none min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
      >
        <VideosTab videos={sources.video_results ?? []} />
      </TabsContent>
    </Tabs>
  );
};
