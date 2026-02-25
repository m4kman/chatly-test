'use client';

import type { FeatureList } from '@repo/constants/features';
import type { Model } from '@repo/types/remote-config';
import type { FC } from 'react';
import type { UserMessage } from '../chat-messages-list.types';
import type { LastMessageProps } from './use-system-message.types';
import type { SystemMessage as DocsMessage } from '@/types/ai-docs';
import type { SystemMessage as SystemMessageType } from '@/types/chat';

import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { memo } from 'react';

import { MessageFooter } from '@/components/chat-messages-list/system-message/message-footer';
import { SystemMessageTypeEnum } from '@/types/chat';

import { ComingSoonCard } from './coming-soon-card';
import { ImageGenTouchPoint } from './image-gen-touch-point';
import { SystemMessageMediaCarousel } from './media-carousel';
import { MessageSources } from './message-sources';
import { ChatRelatedSearches } from './related-searches';
import { SystemMessageResponse } from './system-message-content';
import { useSystemMessage } from './use-system-message';

type ChatMessageProps = Pick<SystemMessageType, 'id' | 'model'> & {
  isLast: boolean;
  isChatHistory: boolean;
  message: SystemMessageType | DocsMessage;
  parentId: string;
  userMessage: UserMessage;
  userMessageContainsFiles: boolean;
  regenerateMessage: (id: string, model: Model) => void;
  feature: FeatureList;
  /**
   * Only provided for the last message.
   * Contains scroll state and loading state that change frequently.
   * Passing these only to the last message prevents ALL messages from
   * re-rendering when scroll position changes.
   */
  lastMessageProps?: LastMessageProps;
  isFirst: boolean;
  isFirstImageMessage: boolean;
  error: string | null;
  showChatLimitMessage: boolean;
  isLandingPage?: boolean;
};

const SystemMessageComponent: FC<ChatMessageProps> = ({
  id,
  message,
  model,
  isLast,
  isChatHistory,
  parentId,
  userMessage,
  userMessageContainsFiles,
  regenerateMessage,
  feature,
  lastMessageProps,
  isFirst,
  isFirstImageMessage,
  error,
  showChatLimitMessage,
  isLandingPage = false,
}) => {
  const {
    modelInfo,
    shouldShowLoader,
    markdownComponents,
    isDropdownOpen,
    setIsDropdownOpen,
    loading,
    textToRender,
    markdownRef,
    modelImageSrc,
    reasoningContent,
    currentContentType,
    reasoningTime,
    shouldShowRelatedSearches,
    isToolCall,
    isBannerVisible,
    isStreaming,
    isHideLoader,
    shouldShowLogoImage,
    shouldShowSources,
    isLandingPageChat,
    hasToolCallAfterToken,
    currentToolName,
    comingSoonHandOffType,
    shouldShowImageGenHandOff,
    showImageGenTouchPoint,
  } = useSystemMessage({
    message,
    id,
    model,
    isLast,
    isChatHistory,
    feature,
    lastMessageProps,
    error,
    showChatLimitMessage,
    isFirstImageMessage,
  });

  const emailBlockContent = message.content[SystemMessageTypeEnum.EMAIL_BLOCK];
  const fullContent = emailBlockContent
    ? `${textToRender}\n\n${emailBlockContent}`
    : textToRender;

  const shouldApplyMinHeight =
    isLast && !isFirst && !showChatLimitMessage && !isLandingPageChat;

  const shouldApplyLandingMinHeight =
    isLast && !isFirst && !showChatLimitMessage && isLandingPageChat;

  return (
    <div
      className={cn('group relative flex w-full flex-col justify-start gap-4', {
        'min-h-[calc(100dvh-370px)] tablet:min-h-[calc(100dvh-350px)]':
          shouldApplyMinHeight && !isBannerVisible,
        'min-h-[calc(100dvh-420px)] tablet:min-h-[calc(100dvh-400px)]':
          shouldApplyMinHeight && isBannerVisible,
        'min-h-[calc(100dvh-500px)] tablet:min-h-[calc(100dvh-600px)]':
          shouldApplyLandingMinHeight && !isBannerVisible,
        'min-h-[calc(100dvh-550px)] tablet:min-h-[calc(100dvh-650px)]':
          shouldApplyLandingMinHeight && isBannerVisible,
      })}
    >
      <div className="flex flex-col gap-4 laptop:flex-row">
        {shouldShowLogoImage && (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-secondary">
            <Image
              src={getCDNUrl(modelImageSrc)}
              alt={modelInfo.name}
              className="rounded-full"
              width={28}
              height={28}
            />
          </div>
        )}
        <div className="my-auto w-full min-w-0">
          <div
            className={cn('flex items-center', {
              'size-full flex-col items-start': textToRender.length,
            })}
          >
            <div
              className={cn('inline-flex max-w-full flex-col', {
                'size-full': textToRender.length,
              })}
              translate="no"
              ref={markdownRef}
            >
              <SystemMessageResponse
                currentContentType={currentContentType}
                message={message}
                reasoningTime={reasoningTime}
                reasoningContent={reasoningContent}
                textToRender={textToRender}
                shouldShowLoader={shouldShowLoader}
                messageId={id}
                customMarkdownComponents={markdownComponents}
                isStreaming={isStreaming}
                isHideLoader={isHideLoader}
                hasToolCallAfterToken={hasToolCallAfterToken}
                currentToolName={currentToolName}
              />
              <SystemMessageMediaCarousel />
            </div>
          </div>
          <div className="mt-4 w-full">
            {comingSoonHandOffType && (
              <ComingSoonCard type={comingSoonHandOffType} />
            )}
            {shouldShowImageGenHandOff && (
              <ImageGenTouchPoint
                messageId={message.id}
                userMessage={userMessage}
                forceShow
              />
            )}
          </div>
          <div
            className={cn(
              'mt-3 flex items-center gap-1 transition duration-500',
              {
                'w-full opacity-100': isLast || isDropdownOpen,
                hidden: loading,
              }
            )}
          >
            <MessageFooter
              model={model}
              content={fullContent}
              parentId={parentId}
              isModelSelectionOpen={isDropdownOpen}
              setIsModelSelectionOpen={setIsDropdownOpen}
              userMessageContainsFiles={userMessageContainsFiles}
              messageId={id}
              userMessage={userMessage}
              regenerateMessage={regenerateMessage}
              feature={feature}
              isWebSearch={isToolCall}
              isLandingPage={isLandingPage}
            />
            {shouldShowSources && (
              <MessageSources
                messageId={id}
                sources={
                  message.content[SystemMessageTypeEnum.TOOL_RESULT].web_results
                }
              />
            )}
          </div>
          {shouldShowRelatedSearches && (
            <ChatRelatedSearches
              relatedSearches={
                message.content[SystemMessageTypeEnum.TOOL_RESULT]
                  .related_searches
              }
            />
          )}
        </div>
      </div>

      {showImageGenTouchPoint && (
        <ImageGenTouchPoint messageId={message.id} userMessage={userMessage} />
      )}
    </div>
  );
};

export const SystemMessage = memo(SystemMessageComponent);
