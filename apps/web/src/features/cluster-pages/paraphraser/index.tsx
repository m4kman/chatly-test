'use client';

import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { SparklesIcon } from '@repo/icons/sparkles';
import { Button } from '@repo/ui/button';
import { FormProvider } from 'react-hook-form';

import { useCopyToClipboard } from 'usehooks-ts';

import { BreadcrumbLandingPages } from '../common/breadcrumb-landing-pages';

import { ParaphraserInput } from './paraphraser-input';
import { ParaphraserOutput } from './paraphraser-output';
import { useParaphraser } from './use-paraphraser';

interface ParaphraserProps {
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
}
export const Paraphraser = ({
  dynamicTemplateProps,
  staticTemplateProps,
}: ParaphraserProps) => {
  const {
    markdownComponents,
    handleGenerate,
    messageContent,
    loading,
    toggleGrammarChecker,
    correctedText,
    formHook,
    setToggleGrammarChecker,
    userInput,
  } = useParaphraser({
    dynamicTemplateProps,
    staticTemplateProps,
  });

  const [, copyToClipboard] = useCopyToClipboard();

  return (
    <FormProvider {...formHook}>
      <div className="mt-[72px] flex flex-col items-center justify-center gap-6 px-10 py-12 desktop:px-[164px]">
        <div className="w-full self-start py-[10px] tablet:pl-5 desktop-sm:pl-24 desktop:pl-0">
          <BreadcrumbLandingPages
            breadcrumbs={
              dynamicTemplateProps.breadcrumbs ??
              staticTemplateProps.breadcrumbs
            }
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-3">
          <h1 className="text-center text-heading-sm font-semibold laptop:text-heading-2xl laptop:font-bold">
            {dynamicTemplateProps.title ?? staticTemplateProps.title}
          </h1>
          <p className="text-center text-body-md font-normal text-secondary">
            {dynamicTemplateProps.subtitle ?? staticTemplateProps.subtitle}
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="flex w-full flex-col flex-wrap items-center justify-center gap-4 tablet:items-start tablet:justify-start desktop-sm:flex-row desktop-sm:gap-4">
            <div className="w-screen items-center justify-center px-4 tablet:w-auto tablet:px-0">
              <ParaphraserInput
                dynamicTemplateProps={dynamicTemplateProps}
                staticTemplateProps={staticTemplateProps}
                formHook={formHook}
                handleGenerate={handleGenerate}
                buttonText={
                  dynamicTemplateProps.buttonText ??
                  staticTemplateProps.buttonText ??
                  'Paraphrase'
                }
              />
            </div>

            <div className="w-screen items-center justify-center px-4 tablet:w-auto tablet:px-0">
              <ParaphraserOutput
                dynamicTemplateProps={dynamicTemplateProps}
                staticTemplateProps={staticTemplateProps}
                formHook={formHook}
                messageContent={messageContent}
                markdownComponents={markdownComponents}
                copyToClipboard={copyToClipboard}
                isLoading={loading}
                correctedText={correctedText}
                toggleGrammarChecker={toggleGrammarChecker}
                setToggleGrammarChecker={setToggleGrammarChecker}
              />
            </div>
          </div>
          <Button
            variant="brand"
            shape="pill"
            type="button"
            className="hidden h-12 w-fit px-3 py-[10px] text-label-lg font-medium tablet:px-4 tablet:py-3 tablet:text-label-xl desktop-sm:flex"
            onClick={handleGenerate}
            disabled={!userInput}
          >
            {dynamicTemplateProps.buttonText ??
              staticTemplateProps.buttonText ??
              'Paraphrase'}{' '}
            &nbsp; <SparklesIcon />
          </Button>
        </div>
      </div>
    </FormProvider>
  );
};
