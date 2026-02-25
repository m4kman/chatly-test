import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

const SettingsItemRoot: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex h-5 w-full items-center justify-between text-primary">
      {children}
    </div>
  );
};

const SettingsItemLeft: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex items-center gap-1.5 text-body-sm text-primary">
      {children}
    </div>
  );
};

const SettingsItemRight: FC<PropsWithChildren> = ({ children }) => {
  return <div className="flex items-center">{children}</div>;
};

export const SettingsItem = {
  Root: SettingsItemRoot,
  Left: SettingsItemLeft,
  Right: SettingsItemRight,
};
