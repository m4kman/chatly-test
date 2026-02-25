import type { FC } from 'react';
import { MoonIcon } from '@repo/icons/moon-icon';
import { SunIcon } from '@repo/icons/sun-icon';
import { SunMoonIcon } from '@repo/icons/sun-moon-icon';
import {
  SegmentedControls,
  SegmentedControlsAnimatedTrigger,
  SegmentedControlsList,
} from '@repo/ui/segmented-controls';
import { useTheme } from 'next-themes';

export const ThemeSelector: FC = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="flex h-8 w-full items-center justify-between gap-2 pl-2">
      <div className="flex items-center justify-start gap-2">
        <SunIcon className="size-[16px] stroke-[1.5] text-primary" />
        <span className="text-label-sm font-medium text-primary">Theme</span>
      </div>
      <SegmentedControls
        value={theme}
        onValueChange={(value) => setTheme(value)}
      >
        <SegmentedControlsList variant="secondary-variant" size="sm">
          <SegmentedControlsAnimatedTrigger
            value={themes[0]}
            layoutId="theme-tabs"
            variant="secondary"
            isActive={theme === themes[0]}
            size="sm"
            className="[&_svg]:stroke-[1.5px]"
          >
            <SunIcon />
          </SegmentedControlsAnimatedTrigger>
          <SegmentedControlsAnimatedTrigger
            value={themes[1]}
            layoutId="theme-tabs"
            variant="secondary"
            isActive={theme === themes[1]}
            size="sm"
            className="[&_svg]:stroke-[1.5px]"
          >
            <MoonIcon />
          </SegmentedControlsAnimatedTrigger>
          <SegmentedControlsAnimatedTrigger
            value={themes[2]}
            layoutId="theme-tabs"
            variant="secondary"
            isActive={theme === themes[2]}
            size="sm"
            className="[&_svg]:stroke-[1.5px]"
          >
            <SunMoonIcon />
          </SegmentedControlsAnimatedTrigger>
        </SegmentedControlsList>
      </SegmentedControls>
    </div>
  );
};
