import type { FC } from 'react';
import { Button } from '@repo/ui/button';

import { Input } from '@/components/input';

import { hexToHsl } from './color-input.utils';
import { useColorInput } from './use-color-input';

interface ColorInputProps {
  initialColor?: string;
  initialOpacity?: number;
  onCancel?: () => void;
  onDone?: (color: string, opacity: number) => void;
}

export const ColorInput: FC<ColorInputProps> = ({
  initialColor = '#4F46E5',
  initialOpacity = 1,
  onCancel,
  onDone,
}: ColorInputProps) => {
  const {
    currentHex,
    handleMouseDown,
    opacity,
    setOpacity,
    hue,
    selectorX,
    selectorY,
    selectorRef,
    setHue,
    setLightness,
    setSaturation,
  } = useColorInput(initialColor, initialOpacity);

  return (
    <div className="flex w-[248px] flex-col items-center justify-center gap-0 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
      <div className="flex w-full flex-col items-start justify-center gap-1.5 p-2">
        <p className="text-label-md font-medium text-tertiary">Custom color</p>
        <div
          ref={selectorRef}
          role="button"
          tabIndex={0}
          aria-label="Color picker"
          className="relative h-[152px] w-full cursor-crosshair rounded-[4px] select-none"
          style={{
            background: `hsl(${hue}, 100%, 50%)`,
          }}
          onMouseDown={handleMouseDown}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
            }
          }}
        >
          <div className="absolute inset-0 rounded-[4px] bg-linear-to-r from-white to-transparent" />
          <div className="absolute inset-0 rounded-[4px] bg-linear-to-t from-black to-transparent" />
          <div
            className="pointer-events-none absolute"
            style={{
              left: `${selectorX}%`,
              top: `${selectorY}%`,
              transform: 'translate(-50%, -50%)',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              border: '2px solid white',
              boxShadow:
                '0 0 0 1px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.2)',
              backgroundColor: currentHex,
            }}
          />
        </div>
      </div>
      <div className="flex w-full flex-col items-start justify-center gap-4 p-2 pb-0">
        <input
          type="range"
          min={0}
          max={360}
          value={hue}
          onChange={(e) => setHue(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full"
          style={{
            background:
              'linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)',
          }}
        />
        <input
          type="range"
          min={0}
          max={100}
          value={opacity}
          onChange={(e) => setOpacity(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full"
          style={{
            background: `linear-gradient(to right, rgba(255,255,255,0), ${currentHex}`,
          }}
        />

        <div className="flex w-full items-center gap-2">
          <Input
            value={currentHex}
            onChange={(e) => {
              const newHex = e.target.value;
              if (/^#[0-9A-F]{0,6}$/i.test(newHex) && newHex.length === 7) {
                const [h, s, l] = hexToHsl(newHex);
                setHue(h);
                setSaturation(s);
                setLightness(l);
              }
            }}
            className="w-[142px]"
          />

          <Input
            type="number"
            value={opacity}
            min={0}
            max={100}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-[66px] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0"
          />
        </div>

        <div className="flex w-full justify-center gap-2">
          <Button
            variant="secondary"
            size="md"
            className="w-full"
            shape="pill"
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            size="md"
            shape="pill"
            className="w-full"
            onClick={() => onDone?.(currentHex, opacity / 100)}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};
