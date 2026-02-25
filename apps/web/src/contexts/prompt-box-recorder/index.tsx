'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import type { PromptBoxRecorderContextState } from './prompt-box-recorder.types';
import { useCurrentEditor } from '@tiptap/react';

import { createContext, use, useMemo } from 'react';

import { useSpeechToText } from '@/hooks/use-speech-to-text';

const PromptBoxRecorderContext = createContext<
  PromptBoxRecorderContextState | undefined
>(undefined);

export const PromptBoxRecorderProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const { editor } = useCurrentEditor();
  const recorder = useSpeechToText({ editor });

  const value = useMemo(
    () => ({
      isRecording: recorder.isRecording,
      isProcessing: recorder.isProcessing,
      time: recorder.time,
      startRecording: recorder.startRecording,
      stopRecording: recorder.stopRecording,
      cancelRecording: recorder.cancelRecording,
    }),
    [
      recorder.isRecording,
      recorder.isProcessing,
      recorder.time,
      recorder.startRecording,
      recorder.stopRecording,
      recorder.cancelRecording,
    ]
  );

  return (
    <PromptBoxRecorderContext value={value}>
      {children}
    </PromptBoxRecorderContext>
  );
};

export const usePromptBoxRecorder = () => {
  const context = use(PromptBoxRecorderContext);
  if (!context) {
    throw new Error(
      'usePromptBoxRecorder must be used within a PromptBoxRecorderProvider'
    );
  }

  return context;
};
