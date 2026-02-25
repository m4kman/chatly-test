import type { UseSystemMessageProps } from './use-system-message.types';
import { FeatureList } from '@repo/constants/features';
import { useBannerStore } from '@repo/stores/banner-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { handleCopyWithoutStyles } from '@repo/utils/copy-paste';
import { isEmpty } from 'lodash';
import { useTheme } from 'next-themes';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useAnimatedText } from '@/hooks/use-animated-text';
import { useUserStoreContext } from '@/stores/user-store';
import { HandOffType } from '@/types/ai-docs';
import { SystemMessageTypeEnum } from '@/types/chat';
import { SYSTEM_MESSAGE_SCROLL_STOP_SCREEN_PERCENTAGE } from './system-message.constants';
import { getMarkdownComponents } from './system-message.utils';

// Stable no-op function to avoid recreating on every render
const NOOP = () => {};

export const useSystemMessage = ({
  message,
  id,
  model,
  isLast,
  isChatHistory,
  showChatLimitMessage,
  isFirstImageMessage,
  // These props are ONLY passed to the last message to prevent all messages
  // from re-rendering when scroll state or loading state changes
  lastMessageProps,
  feature,
}: UseSystemMessageProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHideLoader, setIsHideLoader] = useState(false);
  const { currentContentType, loading: isStreaming } = useChatContext();
  // Use props if provided (for last message), otherwise use stable defaults
  // This prevents non-last messages from re-rendering on scroll/loading changes
  const loading = lastMessageProps?.loading ?? false;
  const messagesReasonedTimeMap = useMemo(() => {
    return lastMessageProps?.messagesReasonedTimeMap ?? {};
  }, [lastMessageProps]);
  const hasToolCallAfterToken =
    lastMessageProps?.hasToolCallAfterToken ?? false;
  const currentToolName = lastMessageProps?.currentToolName ?? null;
  // Scroll-related props - MUST be stable for non-last messages
  const stopScroll = lastMessageProps?.stopScroll ?? NOOP;
  const escapedFromLock = lastMessageProps?.escapedFromLock ?? true;

  const { isBannerVisible } = useBannerStore();

  const { getModelInfo, isLandingPageChat } = useChatConfigContext();

  const { loading: isDocsChatLoading } = useDocsChatContext();

  const { resolvedTheme } = useTheme();

  const userId = useUserStoreContext((state) => state.user?.id);

  const markdownRef = useRef<HTMLDivElement>(null);

  const { logos, handOffConfig } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      logos: state.branding.logos,
      handOffConfig: state.handOffConfig,
    }))
  );

  const modelInfo = getModelInfo(model);

  const isToolCall = useMemo(
    () =>
      message.content[SystemMessageTypeEnum.TOOL_RESULT] &&
      message.content[SystemMessageTypeEnum.TOOL_RESULT].web_results.length > 0,
    [message.content]
  );

  const isChatLoading = useMemo(
    () => isStreaming || isDocsChatLoading,
    [isStreaming, isDocsChatLoading]
  );

  const isMessageEmpty = useMemo(
    () =>
      Object.entries(message.content).every(([key, value]) =>
        key === SystemMessageTypeEnum.TOOL_RESULT
          ? Object.values(value).every(isEmpty)
          : isEmpty(value)
      ),
    [message.content]
  );

  const sources = useMemo(
    () => message.content[SystemMessageTypeEnum.CITATION],
    [message.content]
  );

  const handOffType = message.content[SystemMessageTypeEnum.HAND_OFF] ?? '';
  const tokenContent = message.content[SystemMessageTypeEnum.TOKEN] ?? '';
  const isHandOffWithNoToken =
    (handOffType === HandOffType.SHEETS ||
      handOffType === HandOffType.SLIDES ||
      handOffType === HandOffType.IMAGE) &&
    !tokenContent.trim();
  const effectiveTokenText = isHandOffWithNoToken
    ? (handOffConfig.messages[handOffType] ?? '')
    : tokenContent;

  const { animatedText: animatedReasoning } = useAnimatedText({
    text: message.content[SystemMessageTypeEnum.REASONING],
    duration: 0.4,
  });

  const { animatedText, loading: isTokenAnimationLoading } = useAnimatedText({
    text: effectiveTokenText,
  });

  const isTokenAnimationComplete = isChatHistory || !isTokenAnimationLoading;

  const shouldShowImageGenHandOff = useMemo(() => {
    return (
      !loading && isTokenAnimationComplete && handOffType === HandOffType.IMAGE
    );
  }, [loading, isTokenAnimationComplete, handOffType]);

  const comingSoonHandOffType = useMemo(():
    | HandOffType.SHEETS
    | HandOffType.SLIDES
    | null => {
    if (
      loading ||
      !isTokenAnimationComplete ||
      (handOffType !== HandOffType.SHEETS && handOffType !== HandOffType.SLIDES)
    ) {
      return null;
    }
    return handOffType;
  }, [loading, isTokenAnimationComplete, handOffType]);

  const markdownComponents = useMemo(() => {
    return getMarkdownComponents({
      messageId: id,
      userId: userId ?? '',
      isLast,
      isDark: resolvedTheme === 'dark',
    });
  }, [id, isLast, userId, resolvedTheme]);

  const shouldShowRelatedSearches = useMemo(
    () =>
      message.content[SystemMessageTypeEnum.TOOL_RESULT] &&
      message.content[SystemMessageTypeEnum.TOOL_RESULT].related_searches
        .length > 0 &&
      !isChatLoading,
    [message.content, isChatLoading]
  );

  const shouldShowLoader = isChatHistory
    ? false
    : isLast && isMessageEmpty && !isHideLoader && isChatLoading && loading;

  const showImageGenTouchPoint = useMemo(() => {
    return isLast && isFirstImageMessage && !showChatLimitMessage && !loading;
  }, [isFirstImageMessage, isLast, loading, showChatLimitMessage]);

  const textToRender =
    isLast && !isChatHistory ? animatedText : effectiveTokenText;

  const reasoningToRender =
    isLast && !isChatHistory ? animatedReasoning : message.content.reasoning;

  /**
   * Effect that handles scroll locking behavior based on message content height
   * Stops auto-scrolling if content height exceeds threshold percentage of viewport
   * and user hasn't manually escaped scroll lock
   * @effect
   * @listens textToRender - Reruns when rendered text content changes
   * @listens escapedFromLock - Reruns when user escapes scroll lock
   * @listens stoppedScroll - Reruns when scroll has been stopped
   * @listens stopScroll - Reruns if stop scroll function changes
   */
  useEffect(() => {
    if (markdownRef.current) {
      const contentHeight = markdownRef.current.scrollHeight;
      const viewportHeight = window.innerHeight;

      const stopScrollHeightForComponent =
        viewportHeight * (SYSTEM_MESSAGE_SCROLL_STOP_SCREEN_PERCENTAGE / 100);

      if (contentHeight > stopScrollHeightForComponent && !escapedFromLock) {
        stopScroll();
      }
    }
  }, [textToRender, escapedFromLock, stopScroll]);

  useEffect(() => {
    const element = markdownRef.current;
    if (!element) return () => {};

    element.addEventListener('copy', handleCopyWithoutStyles);

    return () => {
      element.removeEventListener('copy', handleCopyWithoutStyles);
    };
  }, []);

  useEffect(() => {
    if (isHideLoader) return () => {};

    let timeoutId: NodeJS.Timeout;

    if (shouldShowLoader && isChatLoading) {
      timeoutId = setTimeout(() => {
        if (isMessageEmpty && isChatLoading) setIsHideLoader(true);
      }, 3000);
    }

    return () => clearTimeout(timeoutId);
  }, [shouldShowLoader, isHideLoader, isMessageEmpty, isChatLoading]);

  return {
    shouldShowLoader,
    modelInfo,
    markdownComponents,
    isDropdownOpen,
    setIsDropdownOpen,
    loading,
    textToRender,
    markdownRef,
    modelImageSrc: modelInfo.isOpenAiModel
      ? logos[FeatureList.AI_CHAT]
      : modelInfo.image,
    sources,
    reasoningContent: reasoningToRender,
    currentContentType,
    reasoningTime: messagesReasonedTimeMap[id],
    shouldShowRelatedSearches,
    isToolCall,
    isBannerVisible,
    isStreaming: isChatLoading,
    isHideLoader: isHideLoader && isMessageEmpty,
    shouldShowLogoImage: feature !== FeatureList.AI_DOCS,
    shouldShowSources: feature !== FeatureList.AI_DOCS && isToolCall,
    isLandingPageChat,
    hasToolCallAfterToken,
    currentToolName,
    isTokenAnimationComplete,
    comingSoonHandOffType,
    shouldShowImageGenHandOff,
    showImageGenTouchPoint,
  };
};
