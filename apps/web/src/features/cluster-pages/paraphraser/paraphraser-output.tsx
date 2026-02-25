import type { Dispatch, SetStateAction } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { InputConfig } from './use-paraphraser';
import type { CustomMarkdownComponents } from '@/components/chat-messages-list/system-message/use-system-message.types';
import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { CopyIcon } from '@repo/icons/copy';

import { Button } from '@repo/ui/button';
import { useCallback } from 'react';
import { Streamdown } from 'streamdown';
import { ChatStreamLoader } from '@/components/chat-stream-loader';
import { toast } from '@/components/toast';

import { getDefaultStreamdownPlugins } from '@/utils/markdown';
import { ParaphraserActions } from './paraphraser-actions';

const defaultStreamdownRehypePlugins = getDefaultStreamdownPlugins();

interface ParaphraserOutputProps {
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
  messageContent: string;
  markdownComponents: CustomMarkdownComponents;
  copyToClipboard: (text: string) => Promise<boolean>;
  isLoading: boolean;
  correctedText: string;
  toggleGrammarChecker: boolean;
  setToggleGrammarChecker: Dispatch<SetStateAction<boolean>>;
  formHook: UseFormReturn<InputConfig>;
}
export const ParaphraserOutput = ({
  dynamicTemplateProps,
  staticTemplateProps,
  messageContent,
  markdownComponents,
  copyToClipboard,
  isLoading,
  correctedText,
  toggleGrammarChecker,
  setToggleGrammarChecker,
  formHook,
}: ParaphraserOutputProps) => {
  const isGrammarChecker = correctedText.length > 0;

  const messageToShow =
    toggleGrammarChecker && isGrammarChecker ? correctedText : messageContent;

  const copyParaphraserOutput = useCallback(() => {
    let messageToCopy = messageToShow;
    if (isGrammarChecker && toggleGrammarChecker) {
      messageToCopy =
        correctedText?.replace(/<correct>|<\/correct>/g, '') ?? '';
    }
    if (isGrammarChecker && !toggleGrammarChecker) {
      messageToCopy = messageToShow.replace(/<error>|<\/error>/g, '') ?? '';
    }

    copyToClipboard(messageToCopy);
    toast.success('Copied to clipboard');
  }, [
    copyToClipboard,
    isGrammarChecker,
    messageToShow,
    toggleGrammarChecker,
    correctedText,
  ]);

  return (
    <div className="flex h-[472px] w-full flex-col justify-between rounded-3xl border border-secondary bg-primary p-4 font-normal text-wrap tablet:h-[472px] tablet:w-[656px] desktop-sm:size-[472px]">
      <ParaphraserActions
        dynamicTemplateProps={dynamicTemplateProps}
        staticTemplateProps={staticTemplateProps}
        messageContent={messageContent}
        formHook={formHook}
      />

      <div
        className="scrollbar-minimal relative h-full overflow-y-auto pt-4 text-body-md wrap-break-word"
        translate="no"
        data-lenis-prevent
      >
        {isLoading ? (
          <ChatStreamLoader />
        ) : (
          <Streamdown
            rehypePlugins={defaultStreamdownRehypePlugins}
            components={markdownComponents}
            className="w-full"
          >
            {messageToShow}
          </Streamdown>
        )}

        {messageToShow === '' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2">
            <span className="text-body-md font-normal whitespace-nowrap text-secondary">
              {dynamicTemplateProps.outputPlaceholderText ??
                staticTemplateProps.outputPlaceholderText}
            </span>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3">
        {isGrammarChecker ? (
          <div className="flex items-center gap-[10px]">
            <div className="px-[10px] py-1.5 text-label-md font-medium text-critical">
              Total Errors: {correctedText.split('<correct>').length - 1}
            </div>
            <Button
              variant="ghost"
              className="rounded-xl border border-brand bg-fill-brand-secondary text-label-md font-medium text-brand"
              onClick={() => setToggleGrammarChecker(!toggleGrammarChecker)}
            >
              {toggleGrammarChecker ? 'Show Original' : 'Fix Grammar'}
            </Button>
          </div>
        ) : (
          <div />
        )}

        {messageToShow && (
          <Button
            variant="ghost"
            size="xs"
            className="group flex items-center gap-[6px] px-[10px] py-1.5 text-label-md font-medium text-secondary hover:bg-fill-brand-secondary hover:text-brand [&>svg]:stroke-[1.5px]"
            onClick={() => copyParaphraserOutput()}
          >
            <CopyIcon className="font-medium text-secondary group-hover:text-brand" />
            Copy
          </Button>
        )}
      </div>
    </div>
  );
};
