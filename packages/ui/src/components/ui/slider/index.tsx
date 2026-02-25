import type { ComponentPropsWithoutRef, ComponentRef, RefObject } from 'react';
import { cn } from '@repo/ui/cn';

import { Slider as SliderPrimitive } from 'radix-ui';

const Slider = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
  ref?: RefObject<ComponentRef<typeof SliderPrimitive.Root>>;
}) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex w-full touch-none items-center select-none',
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-0.5 w-full grow overflow-hidden rounded-full bg-fill-inverse">
      <SliderPrimitive.Range className="absolute h-full bg-fill-tertiary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block size-3 rounded-full border-2 border-inverse bg-primary transition-colors" />
  </SliderPrimitive.Root>
);

Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
