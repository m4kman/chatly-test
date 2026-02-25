import type { FC } from 'react';
import { ShuffleIcon } from '@repo/icons/shuffle-icon';

import { ToggleSettingsIcon } from '@repo/icons/toggle-settings';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { useChatConfigContext } from '@/contexts/chat-config-context';

interface ProviderFilterDropdownProps {
  selectedProvider: string | null;
  setSelectedProvider: (provider: string | null) => void;
}

export const ProviderFilterDropdown: FC<ProviderFilterDropdownProps> = ({
  selectedProvider,
  setSelectedProvider,
}) => {
  const { providers } = useChatConfigContext();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative w-fit p-0 ring-0">
        <Button variant="icon-outline" shape="rect" size="icon-sm">
          <ToggleSettingsIcon />
        </Button>
        {selectedProvider && (
          <div className="absolute top-1 right-1 z-10 size-1.5 rounded-full bg-fill-brand" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="start"
        className="flex w-[274px] flex-col gap-0.5 rounded-2xl border border-primary bg-surface-variant p-2 shadow-sm"
      >
        <p className="p-2 pb-1 text-label-sm font-medium text-tertiary">
          Providers
        </p>
        <DropdownMenuItem
          className={cn('flex w-full items-center gap-2 p-2', {
            'bg-fill-variant-active': selectedProvider === null,
          })}
          onSelect={() => setSelectedProvider(null)}
        >
          <ShuffleIcon className="size-[18px] text-secondary" />
          <p className="text-label-md font-medium text-primary">All</p>
        </DropdownMenuItem>
        {providers.map((provider) => (
          <DropdownMenuItem
            key={provider.name}
            className={cn('flex w-full items-center gap-2 p-2', {
              'bg-fill-variant-active': selectedProvider === provider.name,
            })}
            onSelect={() => setSelectedProvider(provider.name)}
          >
            <div className="relative size-[18px] shrink-0 overflow-hidden rounded-full">
              <Image
                src={getCDNUrl(provider.image)}
                alt={provider.name}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-label-md font-medium text-primary">
              {provider.name}
            </p>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
