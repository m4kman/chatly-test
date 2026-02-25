import type { SettingsSidebarTabs } from './settings.constants';

export interface SettingsProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  settingsTab: SettingsSidebarTabs;
}
