'use client';

import type { FC } from 'react';
import type { Memory } from '@/types/chat';
import { cn } from '@repo/ui/cn';

import { useMemo, useState } from 'react';
import { Command, CommandEmpty, CommandList } from '@/components/command';

import { SettingsHeader } from '../../../settings-header';
import { ManageMemoriesActions } from '../manage-memories-actions';
import { MemoryItem } from '../memory-item';

interface ManageMemoriesContentProps {
  memories?: Memory[];
  showDropdownTrigger?: boolean;
}

export const ManageMemoriesContent: FC<ManageMemoriesContentProps> = ({
  memories,
  showDropdownTrigger = false,
}) => {
  const [sortOrder, setSortOrder] = useState('newest');

  const sortedMemories = useMemo(() => {
    return memories?.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [sortOrder, memories]);

  return (
    <>
      <SettingsHeader.Root>
        <SettingsHeader.Content>
          <SettingsHeader.Title>Saved memories</SettingsHeader.Title>
          <SettingsHeader.Description>
            Chatly remembers and automatically manages useful information from
            chats, making responses more relevant and personal.
          </SettingsHeader.Description>
        </SettingsHeader.Content>
        <SettingsHeader.CloseButton />
      </SettingsHeader.Root>
      <Command className="flex flex-1 flex-col overflow-hidden">
        <ManageMemoriesActions
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
        <CommandList
          className={cn(
            'scrollbar-minimal mt-4 flex max-h-none flex-1 flex-col',
            {
              'mt-0 items-center justify-center': sortedMemories?.length === 0,
            }
          )}
        >
          <CommandEmpty className="text-label-lg text-tertiary">
            No memories found.
          </CommandEmpty>
          {sortedMemories?.map((memory) => (
            <MemoryItem
              key={memory.id}
              memory={memory}
              showDropdownTrigger={showDropdownTrigger}
            />
          ))}
        </CommandList>
      </Command>
    </>
  );
};
