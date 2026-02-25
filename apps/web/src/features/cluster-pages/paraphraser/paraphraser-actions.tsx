import type { FC } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { InputConfig } from './use-paraphraser';
import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';

import { useWatch } from 'react-hook-form';
import { WordLimitSlider } from './word-limit-slider';

interface ParaphraserActionsProps {
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
  messageContent: string;
  formHook: UseFormReturn<InputConfig>;
}
export const ParaphraserActions: FC<ParaphraserActionsProps> = ({
  dynamicTemplateProps,
  staticTemplateProps,
  messageContent,
  formHook,
}) => {
  const formValues = useWatch({
    control: formHook.control,
  });

  const languages =
    dynamicTemplateProps.languages ?? staticTemplateProps.languages;

  const outputLength =
    dynamicTemplateProps.outputLength ?? staticTemplateProps.outputLength;

  const modes = dynamicTemplateProps.modes ?? staticTemplateProps.modes;

  const tones = dynamicTemplateProps.tones ?? staticTemplateProps.tones;

  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-4 bg-primary">
      {languages && languages.length > 0 && (
        <div className="flex w-full flex-col items-start justify-start gap-2 desktop-sm:w-auto">
          <p className="text-label-sm font-normal text-secondary">
            Output Language
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex w-full flex-1 desktop-sm:w-[183px]">
              <p className="text-body-sm font-normal text-secondary">
                {formValues?.language ?? ''}
              </p>
              <DropdownMenuIcon className="stroke-[0.5] text-secondary" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full overflow-hidden desktop-sm:w-[183px]">
              <ScrollArea
                className="flex h-full max-h-[224px] flex-col"
                scrollHideDelay={0}
                type="always"
                data-lenis-prevent
              >
                {languages.map((language) => (
                  <DropdownMenuItem
                    key={language}
                    onClick={() => formHook.setValue('language', language)}
                  >
                    {language && (
                      <Image
                        src={getCDNUrl(`images/country-flags/${language}.png`)}
                        alt={language}
                        width={18}
                        height={18}
                        className="rounded-full"
                      />
                    )}
                    {language}
                  </DropdownMenuItem>
                ))}
                <ScrollBar orientation="vertical" className="w-1" />
              </ScrollArea>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {modes && modes.length > 0 && (
        <div className="flex w-full flex-col items-start justify-start gap-2 desktop-sm:w-auto">
          <p className="text-label-sm font-normal text-secondary">Mode</p>
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full desktop-sm:w-[183px]">
              <p className="text-body-sm font-normal text-secondary">
                {formValues?.mode ?? ''}
              </p>
              <DropdownMenuIcon className="stroke-[0.5] text-secondary" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full desktop-sm:w-[183px]">
              {modes.map((mode) => (
                <DropdownMenuItem
                  key={mode}
                  onClick={() => formHook.setValue('mode', mode)}
                >
                  {mode}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {tones && tones.length > 0 && (
        <div className="flex w-full flex-col items-start justify-start gap-2 desktop-sm:w-auto">
          <p className="text-label-sm font-normal text-secondary">Tone</p>
          <DropdownMenu>
            <DropdownMenuTrigger className="w-full desktop-sm:w-[183px]">
              <p className="text-body-sm font-normal text-secondary">
                {formValues?.tone ?? ''}
              </p>
              <DropdownMenuIcon className="stroke-[0.5] text-secondary" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full desktop-sm:w-[183px]">
              {tones.map((tone) => (
                <DropdownMenuItem
                  key={tone}
                  onClick={() => formHook.setValue('tone', tone)}
                >
                  {tone}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {outputLength && outputLength.length > 0 && (
        <div className="flex w-full flex-col items-start justify-start gap-2 desktop-sm:w-auto">
          <WordLimitSlider
            value={formValues?.outputLength ?? 0}
            min={outputLength[0]}
            max={outputLength[1]}
            onChange={(value) => formHook.setValue('outputLength', value)}
            className="w-full desktop-sm:w-[183px]"
          />
        </div>
      )}
      {messageContent.includes('Humanisation Score:') && (
        <div className="rounded-[10px] bg-fill-brand-secondary px-2 py-1.5 text-label-sm font-medium text-brand">
          Human Score:{' '}
          {messageContent.split('Humanisation Score:')[1].split('</p>')[0]}
        </div>
      )}
    </div>
  );
};
