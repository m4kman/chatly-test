import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useCallback, useMemo } from 'react';
import { usePromptBoxRecorder } from '@/contexts/prompt-box-recorder';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';

interface UsePromptBoxActionsParams {
  generatingResponse: boolean;
  allowMessageStop: boolean;
  allowConcurrentPrompts: boolean;
  prompt: string;
  hasFiles: boolean;
}

export const usePromptBoxActions = ({
  generatingResponse,
  allowConcurrentPrompts,
  allowMessageStop,
  prompt,
  hasFiles,
}: UsePromptBoxActionsParams) => {
  const {
    isRecording,
    isProcessing,
    startRecording,
    stopRecording,
    cancelRecording,
  } = usePromptBoxRecorder();

  const user = useUserStoreContext((state) => state.user);
  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const openDialog = useDialogStore((state) => state.openDialog);

  const openProModal = useCallback(() => {
    openDialog(DialogName.PRO_MODAL);
  }, [openDialog]);

  const shouldRenderPauseButton = useMemo(
    () => generatingResponse && allowMessageStop,
    [generatingResponse, allowMessageStop]
  );

  const shouldRenderSubmitButton = useMemo(
    () =>
      !user ||
      ((!generatingResponse ||
        (generatingResponse && allowConcurrentPrompts)) &&
        (prompt.length !== 0 || hasFiles) &&
        !isRecording),
    [
      user,
      generatingResponse,
      allowConcurrentPrompts,
      prompt.length,
      hasFiles,
      isRecording,
    ]
  );

  const shouldRenderAudioButton = useMemo(
    () => user && prompt.length === 0 && !isRecording && !isProcessing,
    [user, isRecording, isProcessing, prompt.length]
  );

  const shouldRenderStopAndCancelButtons = useMemo(
    () => user && (isRecording || isProcessing),
    [user, isRecording, isProcessing]
  );

  const handleMicrophoneClick = useCallback(() => {
    if (!isSubscriptionActive) {
      openProModal();
    } else {
      startRecording();
    }
  }, [isSubscriptionActive, openProModal, startRecording]);

  return {
    shouldRenderPauseButton,
    shouldRenderSubmitButton,
    shouldRenderAudioButton,
    shouldRenderStopAndCancelButtons,
    isProcessing,
    stopRecording,
    cancelRecording,
    handleMicrophoneClick,
  };
};
