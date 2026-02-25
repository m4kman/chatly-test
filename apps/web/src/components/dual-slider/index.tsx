'use client';

import type { ComponentPropsWithoutRef, ComponentRef, RefObject } from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@repo/ui/cn';
import { Slider } from '@repo/ui/slider';
import { useEffect, useState } from 'react';

const DualSlider = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
  ref?: RefObject<ComponentRef<typeof SliderPrimitive.Root>>;
}) => {
  const [fillLeft, setFillLeft] = useState(0);
  const [fillWidth, setFillWidth] = useState(0);

  const min = props.min ?? -100;
  const max = props.max ?? 100;
  const range = max - min;
  const currentVal = (props.value ?? [0])[0];
  const clampedValue = Math.max(min, Math.min(max, currentVal ?? 0)) ?? 0;
  const valuePercent = range === 0 ? 0 : ((clampedValue - min) / range) * 100;

  useEffect(() => {
    const fillLeftVal = Math.min(50, valuePercent);
    const fillWidthVal = Math.abs(valuePercent - 50);
    setFillLeft(fillLeftVal);
    setFillWidth(fillWidthVal);
  }, [valuePercent]);

  return (
    <div
      className={cn(
        'relative flex w-full touch-none items-center select-none',
        className
      )}
    >
      <div className="pointer-events-none absolute top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-fill-tertiary-disabled" />

      <div
        className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-fill-inverse"
        style={{
          width: `${fillWidth}%`,
          left: `${fillLeft}%`,
        }}
      />
      <Slider
        ref={ref}
        className="relative w-full py-1 [&>span:first-child]:bg-transparent [&>span:first-child>span]:bg-transparent"
        {...props}
      />
    </div>
  );
};

DualSlider.displayName = SliderPrimitive.Root.displayName;

export { DualSlider };
