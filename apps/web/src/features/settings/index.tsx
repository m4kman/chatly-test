'use client';

import type { FC } from 'react';

import type { SettingsProps } from './settings.types';

import { useIsTablet } from '@/hooks/media-query';
import { SettingsDialog } from './settings-dialog';
import { SettingsSheet } from './settings-sheet';

export const Settings: FC<SettingsProps> = (props) => {
  const isTablet = useIsTablet();

  if (isTablet) return <SettingsDialog {...props} />;

  return <SettingsSheet {...props} />;
};
