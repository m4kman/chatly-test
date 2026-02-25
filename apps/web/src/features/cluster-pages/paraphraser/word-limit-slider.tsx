import type { FC } from 'react';
import { Slider } from '@repo/ui/slider';

interface WordLimitSliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

export const WordLimitSlider: FC<WordLimitSliderProps> = ({
  value,
  min,
  max,
  step = 1,
  onChange,
  className,
}) => {
  const handleValueChange = (values: number[]) => {
    if (values.length > 0) {
      onChange(values[0]);
    }
  };

  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-label-sm text-secondary">Word Limit</span>
        <span className="text-label-sm font-medium text-primary">{value}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={handleValueChange}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
      <div className="mt-1 flex justify-between">
        <span className="text-xs text-tertiary">{min}</span>
        <span className="text-xs text-tertiary">{max}</span>
      </div>
    </div>
  );
};
