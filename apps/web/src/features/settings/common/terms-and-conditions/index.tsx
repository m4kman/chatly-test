'use client';

import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { getTermsAndConditionsItems } from '@/features/settings/settings.utils';
import { SettingsItem } from '../settings-item';
import { VisitCTA } from '../visit-cta';

export const TermsAndConditions: FC = () => {
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );
  return (
    <div className="flex flex-col gap-6">
      {getTermsAndConditionsItems(externalLinks).map((item) => (
        <SettingsItem.Root key={item.id}>
          <SettingsItem.Left>
            <span className="text-label-md">{item.title}</span>
          </SettingsItem.Left>
          <SettingsItem.Right>
            <VisitCTA href={item.link} />
          </SettingsItem.Right>
        </SettingsItem.Root>
      ))}
    </div>
  );
};
