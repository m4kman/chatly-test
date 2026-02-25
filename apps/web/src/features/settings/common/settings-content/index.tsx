import type { FC } from 'react';
import { TabsContent } from '@repo/ui/tabs';

import { SettingsSidebarTabs } from '@/features/settings/settings.constants';

import { AccountSettings } from '../account-settings';
import { MemorySettings } from '../memory-settings';
import { Personalization } from '../personalization';
import { SettingsTab } from '../settings-tab';

interface SettingsContentProps {
  onClose: () => void;
}

export const SettingsContent: FC<SettingsContentProps> = ({ onClose }) => {
  return (
    <div className="flex size-full flex-col gap-6 overflow-y-auto bg-primary py-6">
      <TabsContent value={SettingsSidebarTabs.ACCOUNT}>
        <AccountSettings />
      </TabsContent>
      <TabsContent value={SettingsSidebarTabs.SETTINGS}>
        <SettingsTab />
      </TabsContent>
      <TabsContent
        value={SettingsSidebarTabs.PERSONALIZATION}
        className="h-full"
      >
        <Personalization onClose={onClose} />
      </TabsContent>
      <TabsContent value={SettingsSidebarTabs.MEMORY} className="h-full">
        <MemorySettings onClose={onClose} />
      </TabsContent>
    </div>
  );
};
