import type { SystemMessage as DocsMessage } from '@/types/ai-docs';
import type { SystemMessage } from '@/types/chat';

import { isEmpty } from 'lodash';
import { useMemo } from 'react';
import { SystemMessageTypeEnum } from '@/types/ai-docs';

export const useSystemMessageContent = ({
  currentContentType,
  message,
  textToRender,
  isStreaming,
  isHideLoader,
  hasToolCallAfterToken,
}: {
  currentContentType: SystemMessageTypeEnum;
  message: SystemMessage | DocsMessage;
  textToRender: string;
  isStreaming: boolean;
  isHideLoader: boolean;
  hasToolCallAfterToken: boolean;
}) => {
  const isReasoning = useMemo(
    () =>
      currentContentType === SystemMessageTypeEnum.REASONING && !textToRender,
    [currentContentType, textToRender]
  );

  const isCurrentlyProcessingTools = useMemo(
    () =>
      currentContentType === SystemMessageTypeEnum.TOOL_CALL ||
      currentContentType === SystemMessageTypeEnum.TOOL_RESULT,
    [currentContentType]
  );

  const shouldShowToolCalls = useMemo(() => {
    const hasToolCalls = !isEmpty(
      message.content[SystemMessageTypeEnum.TOOL_CALL]
    );
    if (isReasoning || !isStreaming) return false;
    if (isHideLoader && !textToRender) return true;
    return hasToolCalls || isCurrentlyProcessingTools || hasToolCallAfterToken;
  }, [
    message.content,
    isReasoning,
    isStreaming,
    isHideLoader,
    textToRender,
    isCurrentlyProcessingTools,
    hasToolCallAfterToken,
  ]);

  const showToolCallsBeforeToken = useMemo(
    () => shouldShowToolCalls && !textToRender,
    [shouldShowToolCalls, textToRender]
  );
  const showToolCallsAfterToken = useMemo(
    () =>
      shouldShowToolCalls &&
      !!textToRender &&
      (hasToolCallAfterToken || isCurrentlyProcessingTools),
    [
      shouldShowToolCalls,
      textToRender,
      hasToolCallAfterToken,
      isCurrentlyProcessingTools,
    ]
  );

  return {
    showToolCallsAfterToken,
    showToolCallsBeforeToken,
    isReasoning,
  };
};
