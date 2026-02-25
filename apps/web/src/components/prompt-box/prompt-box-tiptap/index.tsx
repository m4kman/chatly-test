import type { FC } from 'react';
import type { PromptBoxTipTapProps } from './prompt-box-tiptap.types';
import { FormControl, FormField } from '@repo/ui/form';

import { EditorContent } from '@tiptap/react';
import { usePromptBoxRecorder } from '@/contexts/prompt-box-recorder';

import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

import { AudioWaveform } from '../audio-waveform';
import { usePromptBoxTipTap } from './use-prompt-box-tiptap';

export const PromptBoxTipTap: FC<PromptBoxTipTapProps> = ({
  autoExpand = false,
  formHook,
  onFilePaste,
  currentPromptPreset,
  allowFilesUpload,
  className,
  onSubmit,
  clearOnSubmit = true,
}) => {
  const {
    editor,
    onKeyDown: handleKeyDown,
    handleCompositionStart,
    handleCompositionEnd,
  } = usePromptBoxTipTap({
    clearOnSubmit,
    formHook,
    onSubmit,
    currentPromptPreset,
    autoExpand,
    onFilePaste,
    allowFilesUpload,
    className,
  });
  const { isRecording, time } = usePromptBoxRecorder();

  if (isRecording) {
    return <AudioWaveform time={time} />;
  }

  return (
    <div className="flex min-h-12 w-full items-start justify-center tablet:min-h-8">
      <FormField
        control={formHook.control}
        name={PromptBoxSchemaKeys.PROMPT}
        render={() => (
          <FormControl>
            <EditorContent
              name={PromptBoxSchemaKeys.PROMPT}
              editor={editor}
              onKeyDown={(event) => {
                handleKeyDown({ event });
                return true;
              }}
              onCompositionStart={() => {
                handleCompositionStart();
                return false;
              }}
              onCompositionEnd={() => {
                handleCompositionEnd();
                return false;
              }}
              className="w-full border-none bg-inherit px-2 py-1"
            />
          </FormControl>
        )}
      />
    </div>
  );
};
