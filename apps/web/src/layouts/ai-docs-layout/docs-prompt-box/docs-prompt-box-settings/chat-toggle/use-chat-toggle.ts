import { useEffect } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { usePromptBoxRecorder } from '@/contexts/prompt-box-recorder';

export const useChatToggle = () => {
  const { isChatMode, setIsChatMode } = useDocsChatContext();
  const { editor } = useDocsEditorContext();
  const { isRecording, isProcessing } = usePromptBoxRecorder();

  const toggleChatMode = () => {
    setIsChatMode((prev) => !prev);
  };

  useEffect(() => {
    if (!editor) return;
    editor.commands.setTextSelection(0);
  }, [editor, isChatMode]);

  return {
    isChatMode,
    toggleChatMode,
    isRecording,
    isProcessing,
  };
};
