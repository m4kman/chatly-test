import type { FC } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';
import { AlertTriangleIcon } from '@repo/icons/alert-triangle';
import { CrossIcon } from '@repo/icons/cross';
import { UndoIcon } from '@repo/icons/undo-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { FormControl, FormField, FormItem, FormLabel } from '@repo/ui/form';
import { isSafari } from 'react-device-detect';

import { FormProvider } from 'react-hook-form';
import { DualSlider } from '@/components/dual-slider';
import { Input } from '@/components/input';
import { ImageAdjustmentSchemaKeys } from '@/schemas/image-adjustment';

const ADJUSTMENT_FIELDS = [
  { key: ImageAdjustmentSchemaKeys.TINT, label: 'Tint' },
  { key: ImageAdjustmentSchemaKeys.SATURATION, label: 'Saturation' },
  { key: ImageAdjustmentSchemaKeys.SHADOWS, label: 'Shadows' },
  { key: ImageAdjustmentSchemaKeys.HIGHLIGHTS, label: 'Highlights' },
  { key: ImageAdjustmentSchemaKeys.EXPOSURE, label: 'Exposure' },
  { key: ImageAdjustmentSchemaKeys.CONTRAST, label: 'Contrast' },
  { key: ImageAdjustmentSchemaKeys.TEMPERATURE, label: 'Temperature' },
];

interface AdjustDropdownContentProps {
  formHook: UseFormReturn<ImageAdjustmentSchemaType>;
  onUndo: () => void;
  canUndo: boolean;
  onCreateCheckpoint: () => void;
  handleAdjustClick: () => void;
}

export const AdjustDropdownContent: FC<AdjustDropdownContentProps> = ({
  handleAdjustClick,
  formHook,
  onUndo,
  canUndo,
  onCreateCheckpoint,
}) => {
  const handleUndo = () => {
    onUndo();
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex size-full flex-col gap-4 overflow-hidden rounded-t-2xl bg-surface px-4 pt-4 tablet:bg-surface-variant tablet:px-0 tablet:pt-0"
    >
      <div
        className={cn(
          'flex w-full gap-3 rounded-xl bg-surface-critical p-3 [&>svg]:size-[18px]',
          {
            hidden: !isSafari,
          }
        )}
      >
        <div className="">
          <AlertTriangleIcon />
        </div>
        <p className="text-label-sm">
          This Feature is unavailable on Safari browser. Try other browser to
          use image adjustment.
        </p>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-label-md font-medium text-tertiary">
          Adjustment
        </span>
        <div className="flex gap-1">
          <Button
            variant="icon-ghost"
            size="icon-sm"
            onClick={handleUndo}
            type="button"
            disabled={!canUndo}
          >
            <UndoIcon />
          </Button>
          <Button
            variant="icon-ghost"
            size="icon-sm"
            onClick={handleAdjustClick}
            type="button"
          >
            <CrossIcon />
          </Button>
        </div>
      </div>
      <FormProvider {...formHook}>
        <form className="h-full">
          <div className="flex h-full flex-col gap-4 overflow-y-auto pb-16 tablet:pb-0">
            {ADJUSTMENT_FIELDS.map((field) => (
              <FormField
                key={field.key}
                control={formHook.control}
                name={field.key}
                render={({ field: formField }) => (
                  <FormItem>
                    <div className="flex items-center justify-between tablet:gap-3">
                      <FormLabel className="w-24 text-label-md font-normal">
                        {field.label}
                      </FormLabel>
                      <FormControl>
                        <DualSlider
                          min={-100}
                          max={100}
                          step={1}
                          value={[formField.value]}
                          onValueChange={(value) =>
                            formField.onChange(value[0])
                          }
                          onValueCommit={onCreateCheckpoint}
                          className="w-32 px-0 py-2"
                        />
                      </FormControl>
                      <Input
                        type="number"
                        min={-100}
                        max={100}
                        value={formField.value}
                        onChange={(e) => {
                          const value = Number.parseInt(e.target.value, 10);
                          if (
                            !Number.isNaN(value) &&
                            value >= -100 &&
                            value <= 100
                          ) {
                            formField.onChange(value);
                          }
                        }}
                        onBlur={onCreateCheckpoint}
                        size="md"
                        className="w-16 [appearance:textfield] rounded-xl text-center text-label-sm text-tertiary [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                    </div>
                  </FormItem>
                )}
              />
            ))}
          </div>
        </form>
      </FormProvider>
    </div>
  );
};
