'use client';

import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { Switch } from '@repo/ui/switch';

import { SettingsFooter } from '../settings-footer';
import { SettingsHeader } from '../settings-header';

import { ManageMemories } from './manage-memories';
import { useMemorySettings } from './use-memory-settings';

interface MemorySettingsProps {
  onClose: () => void;
}

export const MemorySettings: FC<MemorySettingsProps> = ({ onClose }) => {
  const {
    memoryEnabled,
    setMemoryEnabled,
    isDirty,
    memories,
    handleSave,
    handleOpenManageMemories,
    isSubscriptionActive,
  } = useMemorySettings({ onClose });

  return (
    <div className="flex size-full flex-col">
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto pr-6 pl-5">
        <SettingsHeader.Root className="gap-3">
          <SettingsHeader.Content className="w-full">
            <SettingsHeader.Content className="w-full flex-row justify-between gap-2">
              <SettingsHeader.Title>Memory</SettingsHeader.Title>
              <Button
                variant="brand-tonal"
                size="xs"
                shape="pill"
                onClick={handleOpenManageMemories}
              >
                Manage Memory
              </Button>
            </SettingsHeader.Content>
            <SettingsHeader.Description>
              Let Chatly save and use memories
            </SettingsHeader.Description>
          </SettingsHeader.Content>
          <SettingsHeader.CloseButton />
        </SettingsHeader.Root>
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-body-sm font-medium text-primary">
              Reference saved memories
            </p>
            <p className="text-body-sm text-secondary">
              Let Chatly save and use memories when responding.
            </p>
          </div>
          <Switch
            size="md"
            checked={memoryEnabled}
            onCheckedChange={setMemoryEnabled}
            disabled={!isSubscriptionActive}
          />
        </div>
      </div>
      <SettingsFooter
        enabled={isDirty}
        submitType
        onCancel={onClose}
        onSave={handleSave}
      />
      <ManageMemories memories={memories} />
    </div>
  );
};
