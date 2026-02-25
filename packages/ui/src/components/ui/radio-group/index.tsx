'use client';

import type { ComponentPropsWithoutRef, ComponentRef } from 'react';
import type { RadioGroupVariantsProp } from './radio-group.utils';
import { cn } from '@repo/ui/cn';

import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { radioGroupVariants } from './radio-group.utils';

const RadioGroup = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> & {
  ref?: React.RefObject<ComponentRef<typeof RadioGroupPrimitive.Root> | null>;
}) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn('grid gap-2', className)}
      {...props}
      ref={ref}
    />
  );
};
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = ({
  ref,
  className,
  size,
  disabled,
  ...props
}: ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> &
  RadioGroupVariantsProp & {
    ref?: React.RefObject<ComponentRef<typeof RadioGroupPrimitive.Item> | null>;
  }) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(radioGroupVariants({ className, size }))}
      {...props}
      disabled={disabled}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <div
          className="rounded-full transition-all duration-500 [.md_&]:size-2 [.sm_&]:size-1.5"
          aria-disabled={disabled}
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
};
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

interface RadioGroupItemWithLabelProps
  extends
    ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    RadioGroupVariantsProp {
  label?: string;
  hint?: string;
}

const RadioGroupItemWithLabel = ({
  ref,
  className,
  size = 'md',
  disabled,
  label,
  hint,
  ...props
}: RadioGroupItemWithLabelProps & {
  ref?: React.RefObject<ComponentRef<typeof RadioGroupPrimitive.Item> | null>;
}) => {
  return (
    <div className="flex items-start gap-2">
      <RadioGroupItem
        ref={ref}
        className={cn('mt-0.5', className)}
        size={size}
        disabled={disabled}
        {...props}
      />
      {(label || hint) && (
        <div
          className={cn('flex flex-col gap-0.5', {
            '-mt-0.5': size === 'sm',
          })}
        >
          {label && (
            <label
              className={cn(
                'leading-none font-normal peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                {
                  'text-label-md': size === 'sm',
                  'text-label-lg': size === 'md',
                }
              )}
            >
              {label}
            </label>
          )}
          {hint && (
            <p
              className={cn('text-tertiary', {
                'text-label-sm': size === 'sm',
                'text-label-md': size === 'md',
              })}
            >
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
RadioGroupItemWithLabel.displayName = 'RadioGroupItemWithLabel';

export { RadioGroup, RadioGroupItem, RadioGroupItemWithLabel };
