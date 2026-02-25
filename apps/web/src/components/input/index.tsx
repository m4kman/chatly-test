'use client';

import type { ComponentProps } from 'react';
import type {
  InputProps,
  InputRootProps,
  InputSlotProps,
  InputWithSlotProps,
  InputWithVariantProps,
} from '@/components/input/input.types';
import { cn } from '@repo/ui/cn';

import { inputBaseClasses, inputBaseVariants } from './input.utils';

const InputRoot = ({ ref, className, ...props }: InputRootProps) => {
  return (
    <div className={cn('flex items-center', className)} ref={ref} {...props} />
  );
};

const InputSlot = ({ ref, className, ...props }: InputSlotProps) => {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center self-stretch',
        className
      )}
      ref={ref}
      {...props}
    />
  );
};

const BaseInput = ({ ref, ...props }: ComponentProps<'input'>) => {
  return <input ref={ref} {...props} />;
};

const InputWithoutSlot = ({
  ref,
  className,
  size,
  ...props
}: InputWithVariantProps) => {
  return (
    <BaseInput
      ref={ref}
      className={cn(
        inputBaseClasses['without-slot'],
        inputBaseVariants({
          className,
          size,
        })
      )}
      {...props}
    />
  );
};

const InputWithSlot = ({
  ref,
  startSlot = null,
  endSlot = null,
  startSlotProps = {},
  endSlotProps = {},
  containerProps = {},
  className,
  size,
  ...inputProps
}: InputWithSlotProps & InputWithVariantProps) => {
  const {
    className: containerClassName,
    containerRef,
    ...restContainerProps
  } = containerProps;
  return (
    <InputRoot
      ref={containerRef}
      className={cn(
        inputBaseClasses.root,
        inputBaseVariants({
          className: containerClassName,
          variant: inputProps.variant,
          size,
        })
      )}
      {...restContainerProps}
    >
      <div className="flex w-full items-center gap-2">
        {startSlot && <InputSlot {...startSlotProps}>{startSlot}</InputSlot>}
        <BaseInput
          ref={ref}
          className={cn(inputBaseClasses['with-slot'], className)}
          {...inputProps}
        />
      </div>
      {endSlot && <InputSlot {...endSlotProps}>{endSlot}</InputSlot>}
    </InputRoot>
  );
};

const Input = ({ ref, startSlot, endSlot, ...inputProps }: InputProps) => {
  if (startSlot || endSlot) {
    return (
      <InputWithSlot
        ref={ref}
        startSlot={startSlot}
        endSlot={endSlot}
        {...inputProps}
      />
    );
  }
  return <InputWithoutSlot ref={ref} {...inputProps} />;
};

BaseInput.displayName = 'BaseInput';
InputRoot.displayName = 'InputRoot';
InputSlot.displayName = 'InputSlot';
InputWithoutSlot.displayName = 'InputWithoutSlot';
InputWithSlot.displayName = 'InputWithSlot';
Input.displayName = 'Input';

export {
  BaseInput,
  Input,
  InputRoot,
  InputSlot,
  InputWithoutSlot,
  InputWithSlot,
};
