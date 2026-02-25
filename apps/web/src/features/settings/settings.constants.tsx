import { ConnectorsIcon } from '@repo/icons/connectors-icon';
import { MemoryIcon } from '@repo/icons/memory-icon';
import { PersonalizeIcon } from '@repo/icons/personalize-icon';
import { SettingsIcon } from '@repo/icons/settings';
import { UserIcon } from '@repo/icons/user';

export enum SettingsSidebarTabs {
  SETTINGS = 'settings',
  ACCOUNT = 'account',
  PERSONALIZATION = 'personalization',
  MEMORY = 'memory',
  CONNECTORS = 'connectors',
}

export const SETTINGS_SIDEBAR_TABS = [
  {
    icon: <UserIcon className="stroke-[1.5]" />,
    label: 'Account',
    value: SettingsSidebarTabs.ACCOUNT,
  },
  {
    icon: <SettingsIcon className="stroke-[1.5]" />,
    label: 'Settings',
    value: SettingsSidebarTabs.SETTINGS,
  },
  {
    icon: <PersonalizeIcon className="stroke-[1.5]" />,
    label: 'Personalization',
    value: SettingsSidebarTabs.PERSONALIZATION,
  },
  {
    icon: <MemoryIcon className="stroke-[1.5]" />,
    label: 'Memory',
    value: SettingsSidebarTabs.MEMORY,
  },

  {
    icon: <ConnectorsIcon className="stroke-[1.5]" />,
    label: 'Connectors',
    value: SettingsSidebarTabs.CONNECTORS,
    isComingSoon: true,
  },
];
