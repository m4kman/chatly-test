import type { UseFormReturn } from 'react-hook-form';
import type { InputConfig } from './use-paraphraser';
import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { CopyDeckIcon } from '@repo/icons/copy-deck';
import { SparklesIcon } from '@repo/icons/sparkles';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { FormField } from '@repo/ui/form';

import { useMemo } from 'react';

import { useWatch } from 'react-hook-form';

interface ParaphraserInputProps {
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
  handleGenerate: () => void;
  buttonText: string;
  formHook: UseFormReturn<InputConfig>;
}
export const ParaphraserInput = ({
  dynamicTemplateProps,
  staticTemplateProps,
  handleGenerate,
  buttonText,
  formHook,
}: ParaphraserInputProps) => {
  const input = useWatch({
    name: 'input',
    control: formHook.control,
  });

  const suggestionsText = useMemo(() => {
    if (
      dynamicTemplateProps.suggestionsText &&
      dynamicTemplateProps.suggestionsText.length > 0
    ) {
      return dynamicTemplateProps.suggestionsText[
        // eslint-disable-next-line react-hooks/purity
        Math.floor(Math.random() * dynamicTemplateProps.suggestionsText.length)
      ];
    }
    if (
      staticTemplateProps.suggestionsText &&
      staticTemplateProps.suggestionsText.length > 0
    ) {
      return staticTemplateProps.suggestionsText[
        // eslint-disable-next-line react-hooks/purity
        Math.floor(Math.random() * staticTemplateProps.suggestionsText.length)
      ];
    }
    return undefined;
  }, [
    dynamicTemplateProps.suggestionsText,
    staticTemplateProps.suggestionsText,
  ]);

  return (
    <div className="relative flex h-[472px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-secondary bg-primary p-4 font-normal tablet:h-[472px] tablet:w-[656px] desktop-sm:size-[472px]">
      <FormField
        control={formHook.control}
        name="input"
        render={({ field }) => (
          <textarea
            data-lenis-prevent
            id="paraphraser-textarea"
            className="paraphraser-textarea scrollbar-minimal size-full resize-none overflow-y-auto border-none p-0 ring-0 outline-hidden placeholder:text-body-md placeholder:text-tertiary focus:border-none focus:ring-0 focus:outline-hidden"
            placeholder={suggestionsText}
            value={field.value}
            maxLength={
              dynamicTemplateProps.inputLength ??
              staticTemplateProps.inputLength ??
              1000
            }
            onChange={field.onChange}
          />
        )}
      />
      <div className="flex items-center justify-end gap-3">
        <p
          className={cn('text-body-md font-normal text-secondary-disabled', {
            'text-secondary': input.length > 0,
          })}
        >
          {input.length} /{' '}
          {dynamicTemplateProps.inputLength ??
            staticTemplateProps.inputLength ??
            1000}
        </p>
        <Button
          variant="brand"
          shape="pill"
          type="button"
          className="h-10 w-fit px-3 py-[10px] text-label-lg font-medium tablet:px-4 tablet:py-3 tablet:text-label-xl desktop-sm:hidden"
          onClick={handleGenerate}
          disabled={!input}
        >
          {buttonText} &nbsp; <SparklesIcon />
        </Button>
      </div>
      {input.length === 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2">
          <Button
            variant="ghost"
            type="button"
            className="flex w-[199px] items-center justify-center gap-2 rounded-[14px] bg-fill-brand-secondary px-4 py-3 text-label-xl font-medium text-brand"
            onClick={async () => {
              const text = await navigator.clipboard.readText();
              if (text) {
                formHook.setValue('input', text);
              }
            }}
          >
            <CopyDeckIcon className="size-[15px]" />
            Paste Text
          </Button>
        </div>
      )}
    </div>
  );
};
