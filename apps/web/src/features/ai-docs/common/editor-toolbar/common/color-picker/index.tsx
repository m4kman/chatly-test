import type { FC, ReactNode } from 'react';
import { PlusIcon } from '@repo/icons/plus';
import { Button, buttonVariants } from '@repo/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@repo/ui/popover';
import { useState } from 'react';

import { ColorInput } from './color-input';
import { COLOR_PALETTE } from './color-picker.constants';

interface ColorPickerProps {
  heading: string;
  onColorChange: (color: string) => void;
  icon: ReactNode;
  activeColor: string;
}

export const ColorPicker: FC<ColorPickerProps> = ({
  heading,
  onColorChange,
  icon,
  activeColor,
}) => {
  const [customColors, setCustomColors] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const addCustomColor = (color: string, opacity: number) => {
    const hexColor = color.replace('#', '');
    const opacityColor = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, '0');
    setCustomColors((prev) => [...prev, `#${hexColor}${opacityColor}`]);
    onColorChange(`#${hexColor}${opacityColor}`);
    setOpen(false);
  };

  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({
          variant: 'icon-ghost',
          size: 'icon-xs',
          className: 'size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]',
        })}
      >
        {icon}
      </PopoverTrigger>
      <PopoverContent className="flex flex-col items-start justify-center gap-0.5 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
        <p className="p-2 pb-1 text-label-md font-medium text-tertiary">
          {heading}
        </p>
        <div className="flex flex-col items-center justify-center gap-1.5 p-2 pt-0">
          {COLOR_PALETTE.map((colorRow, rowIndex) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={`color-row-${rowIndex}`}
              className="flex items-center justify-center gap-1.5"
            >
              {colorRow.map((color) => (
                <Button
                  key={color}
                  variant="icon-ghost"
                  shape="pill"
                  size="xs"
                  className="size-4 p-0"
                  active={activeColor === color}
                  onClick={() => onColorChange(color)}
                >
                  <div
                    className="size-4 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </Button>
              ))}
            </div>
          ))}
        </div>
        <p className="p-2 pb-1 text-label-md font-medium text-tertiary">
          Custom
        </p>
        <div className="flex items-start justify-center gap-1.5 p-2 pt-0">
          {customColors.map((color) => (
            <Button
              key={color}
              variant="icon-tertiary"
              shape="pill"
              size="xs"
              className="size-4 p-0"
              onClick={() => onColorChange(color)}
            >
              <div
                className="size-4 rounded-full"
                style={{ backgroundColor: color }}
              />
            </Button>
          ))}
          <Popover open={open}>
            <PopoverTrigger
              className={buttonVariants({
                variant: 'icon-tertiary',
                shape: 'pill',
                size: 'xs',
                className: 'size-4 p-0.5',
              })}
              onClick={() => setOpen(true)}
            >
              <PlusIcon className="size-3 stroke-[0.8px]" />
            </PopoverTrigger>
            <PopoverContent className="p-0">
              <ColorInput
                onCancel={() => {
                  setOpen(false);
                }}
                onDone={addCustomColor}
              />
            </PopoverContent>
          </Popover>
        </div>
      </PopoverContent>
    </Popover>
  );
};
