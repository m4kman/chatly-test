import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import { useTheme } from 'next-themes';
import Image from 'next/image';

import { SettingsHeader } from '../settings-header';

const THEME_VALUE_MAPPINGS = [
  {
    src: getCDNUrl('images/settings/light.webp'),
    label: 'Light',
    value: 'light',
  },
  {
    src: getCDNUrl('images/settings/dark.webp'),
    label: 'Dark',
    value: 'dark',
  },
  {
    src: getCDNUrl('images/settings/system-1.webp'),
    label: 'System',
    value: 'system',
  },
];

export const SettingsTab = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-6 pr-6 pl-5">
      <SettingsHeader.Root>
        <SettingsHeader.Content>
          <SettingsHeader.Title>Settings</SettingsHeader.Title>
          <SettingsHeader.Description>
            Configure your global application preferences.
          </SettingsHeader.Description>
        </SettingsHeader.Content>
        <SettingsHeader.CloseButton />
      </SettingsHeader.Root>
      <div className="flex flex-col gap-3">
        <p className="text-body-sm font-medium text-primary">Appearance</p>
        <div className="flex gap-[18px]">
          {THEME_VALUE_MAPPINGS.map((item) => (
            <button
              type="button"
              key={item.label}
              className="flex flex-col gap-1"
              onClick={() => setTheme(item.value)}
            >
              <Image
                src={item.src}
                alt={`${item.label} theme`}
                width={136}
                height={104}
                className={cn('rounded-md', {
                  'border border-inverse': theme === item.value,
                })}
              />
              <span
                className={cn(
                  'text-center text-body-xs font-medium text-tertiary',
                  {
                    'text-primary': theme === item.value,
                  }
                )}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
