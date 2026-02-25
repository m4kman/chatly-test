import type { PropsWithChildrenAndClassName } from '@repo/types/common';
import type { FC } from 'react';
import type {
  PromptBoxSettingsProps,
  PromptBoxSettingsTriggerProps,
} from './prompt-box-settings.types';
import { ToggleSettingsIcon } from '@repo/icons/toggle-settings';
import { Button } from '@repo/ui/button';

import { cn } from '@repo/ui/cn';

import { useIsTablet } from '@/hooks/media-query';
import { PromptBoxSettingsPopover } from './prompt-box-settings-popover';
import { PromptBoxSettingsSheet } from './prompt-box-settings-sheet';
import { PromptBoxSettingsTooltip } from './prompt-box-settings-tooltip';
import { createPromptBoxSettingsHandlers } from './prompt-box-settings.utils';

const PromptBoxSettingsRoot: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return <div className={cn('flex cursor-pointer', className)}>{children}</div>;
};

const PromptBoxSettingsTrigger: FC<PromptBoxSettingsTriggerProps> = ({
  className,
  settingsOpen,
  setSettingsOpen,
  settingsButtonRef,
}) => {
  const { handleSettingsBtnClick } = createPromptBoxSettingsHandlers({
    setSettingsOpen,
  });

  return (
    <Button
      ref={settingsButtonRef}
      type="button"
      variant="ghost"
      size="icon-sm"
      disabled={settingsOpen}
      onClick={handleSettingsBtnClick}
      className={cn(
        'rounded-full bg-fill-tertiary hover:bg-fill-tertiary-hover',
        {
          'bg-fill-secondary-active': settingsOpen,
        },
        className
      )}
    >
      <ToggleSettingsIcon className="size-4 text-primary" />
    </Button>
  );
};

const PromptBoxSettingsContent: FC<PromptBoxSettingsProps> = ({
  children,
  settingsOpen,
  ...restProps
}) => {
  const isTablet = useIsTablet();

  return (
    <>
      <PromptBoxSettingsPopover
        settingsOpen={settingsOpen && isTablet}
        {...restProps}
      >
        {children}
      </PromptBoxSettingsPopover>
      <PromptBoxSettingsSheet
        settingsOpen={settingsOpen && !isTablet}
        {...restProps}
      >
        {children}
      </PromptBoxSettingsSheet>
    </>
  );
};

export const PromptBoxSettings = {
  Root: PromptBoxSettingsRoot,
  Trigger: PromptBoxSettingsTrigger,
  ToolTip: PromptBoxSettingsTooltip,
  Content: PromptBoxSettingsContent,
};
