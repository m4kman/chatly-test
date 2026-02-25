'use client';

import type { FC } from 'react';

import type { CustomMarkdownComponents } from '../use-system-message.types';
import type { SystemMessage as DocsMessage } from '@/types/ai-docs';
import type { SystemMessage } from '@/types/chat';
import { ChatStreamLoader } from '@/components/chat-stream-loader';
import { MessageResponse, ReasoningResponse } from '@/components/message';

import { SystemMessageTypeEnum } from '@/types/chat';
import { EmailBlock } from '../email-block';
import { SystemMessageVideoGrid } from '../video-grid';

import { ChatToolCalls } from './tool-calls';
import { useSystemMessageContent } from './use-system-message-content';

interface SystemMessageResponseProps {
  currentContentType: SystemMessageTypeEnum;
  message: SystemMessage | DocsMessage;
  messageId: string;
  reasoningTime?: number;
  reasoningContent: string;
  textToRender: string;
  shouldShowLoader: boolean;
  customMarkdownComponents: CustomMarkdownComponents;
  isStreaming: boolean;
  isHideLoader: boolean;
  hasToolCallAfterToken: boolean;
  currentToolName: string | null;
}

export const SystemMessageResponse: FC<SystemMessageResponseProps> = ({
  messageId,
  message,
  reasoningTime,
  currentContentType,
  reasoningContent,
  shouldShowLoader,
  textToRender,
  customMarkdownComponents: markdownComponents,
  isStreaming,
  isHideLoader,
  hasToolCallAfterToken,
  currentToolName,
}) => {
  const { showToolCallsBeforeToken, showToolCallsAfterToken, isReasoning } =
    useSystemMessageContent({
      currentContentType,
      message,
      textToRender,
      isStreaming,
      isHideLoader,
      hasToolCallAfterToken,
    });

  return (
    <>
      {showToolCallsBeforeToken && (
        <ChatToolCalls
          content={message.content}
          currentToolName={currentToolName}
          minDisplayTime={5}
        />
      )}
      {message.content[SystemMessageTypeEnum.REASONING] && (
        <ReasoningResponse
          isReasoning={isReasoning}
          messageId={messageId}
          reasoningTime={reasoningTime}
          components={markdownComponents}
          className="w-full self-start text-primary"
        >
          {reasoningContent}
        </ReasoningResponse>
      )}
      {textToRender && (
        <MessageResponse
          className="w-full text-primary"
          components={markdownComponents}
        >
          {textToRender}
        </MessageResponse>
      )}
      {showToolCallsAfterToken && (
        <ChatToolCalls
          content={message.content}
          currentToolName={currentToolName}
          minDisplayTime={5}
        />
      )}
      {message.content[SystemMessageTypeEnum.CITATION_VIDEO] &&
        message.content[SystemMessageTypeEnum.CITATION_VIDEO].length > 0 && (
          <SystemMessageVideoGrid
            videos={message.content[SystemMessageTypeEnum.CITATION_VIDEO]}
          />
        )}
      {message.content[SystemMessageTypeEnum.EMAIL_BLOCK] && (
        <EmailBlock
          content={message.content[SystemMessageTypeEnum.EMAIL_BLOCK]}
          markdownComponents={markdownComponents}
        />
      )}
      {shouldShowLoader && !textToRender && !isReasoning && (
        <ChatStreamLoader />
      )}
    </>
  );
};
