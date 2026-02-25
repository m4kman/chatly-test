'use client';

import type { FC, PropsWithChildren } from 'react';
import type {
  CreateRevisionParams,
  DocsChatContextState,
  PendingAnalyticsRef,
  SendMessageParams,
  SessionState,
  TrackActionFunction,
  TrackDetailFunction,
} from './docs-chat-context.types';
import type { GetRevisionsResponse } from '@/services/docs-services/docs-services.types';
import type { Revision, UserMessage } from '@/types/ai-docs';
import { ProcessingStatus } from '@repo/constants/analytic-events/processing-status';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { AI_DOCS_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { generateId } from '@repo/utils/generate-id';
import { getURLWithParams } from '@repo/utils/url';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useQueryClient } from '@tanstack/react-query';
import { useParams, usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useShallow } from 'zustand/shallow';
import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { APIEndpointsEnum } from '@/constants/api-constants';
import { EDITOR_DEFAULT_CONTENT } from '@/constants/docs';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useHistoryContext } from '@/contexts/history-context';
import { useLogout } from '@/hooks/auth/use-logout';
import { useUpdateServiceFeedbackState } from '@/hooks/service-feedback';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useDocsAgent } from '@/hooks/use-docs-agent';
import {
  useCreateBlankRevisionMutation,
  useGetRevisionsQuery,
} from '@/hooks/use-docs-revisions';
import { DocsRevisionsQueryKeys } from '@/hooks/use-docs-revisions/use-docs-revisions.constant';
import { useDynamicMetadata } from '@/hooks/use-dynamic-metadata';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUpdateChatThumbnailMutation } from '@/hooks/use-update-chat-thumbnail';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import {
  flushChatHistory,
  getMessages,
  saveChatTitle,
} from '@/services/docs-services';
import { useUserStoreContext } from '@/stores/user-store';
import { handleTokenRestore } from '@/utils/auth/token';
import { parseDocsHistoryMessages } from '@/utils/docs-history';

import { isChatInHistory } from '@/utils/history';
import { useDocsEditorContext } from '../docs-editor-context';
import { SessionDetailKey } from './docs-chat-context.constants';
import { createInitialSessionState } from './docs-chat-context.session-utils';

const DocsChatContext = createContext<DocsChatContextState | undefined>(
  undefined
);

export const DocsChatProvider: FC<PropsWithChildren> = ({ children }) => {
  const user = useUserStoreContext((state) => state.user);
  const [showSelectionInPromptBox, setShowSelectionInPromptBox] =
    useState(false);
  const { chatHistory, syncUnifiedChatHistory, setIsDuplicating } =
    useChatHistoryContext();

  const [hasEditedDoc, setHasEditedDoc] = useState(false);
  const [isChatMode, setIsChatMode] = useState(false);
  const [isChatHistory, setIsChatHistory] = useState(false);
  const { isHistoryActive, toolCalls } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      isHistoryActive: state.isHistoryActive,
      toolCalls: state.toolCalls,
    }))
  );
  const {
    editor,
    setContent,
    getContent,
    getCurrentSelectionInfo,
    setEditable: setDocsEditorEditable,
    setShouldOpenEditor,
  } = useDocsEditorContext();
  const [currentRevision, setCurrentRevision] = useState<Revision | null>(null);
  const previousIdRef = useRef<string | null>(null);
  const initialContentLoadedRef = useRef(false);
  const revisionContentLoadedRef = useRef(false);

  const sessionStateRef = useRef<SessionState>(createInitialSessionState());
  const initialTokensCapturedRef = useRef(false);

  const pendingAnalyticsRef = useRef<PendingAnalyticsRef>(null);

  const queryClient = useQueryClient();

  const params = useParams();
  const router = useRouter();
  const { setCarryForward } = useCarryForward();

  const updateServiceFeedbackState = useUpdateServiceFeedbackState();

  const { hasReachedLimit, getCreditsLeft } = usePromptLimits();

  const hasConsumedCredits = hasReachedLimit(APIEndpointsEnum.DOC_COMPLETIONS);
  const credits = getCreditsLeft();

  const openDialog = useDialogStore((state) => state.openDialog);

  const openDailyLimitDialog = useCallback(() => {
    openDialog(DialogName.DAILY_LIMIT);
  }, [openDialog]);

  const id = useMemo(() => params.id?.toString() ?? generateId(), [params.id]);

  const isHistoryChat = useMemo(
    () => isChatInHistory({ chatId: id, chatHistory }),
    [id, chatHistory]
  );

  useDynamicMetadata({
    feature: FeatureList.AI_DOCS,
    title: isHistoryChat?.title ?? AI_DOCS_METADATA.title,
    description: isHistoryChat?.summary ?? AI_DOCS_METADATA.description,
  });

  const { data: docRevisionsData, refetch: refetchRevisions } =
    useGetRevisionsQuery(id, !!isHistoryChat);

  const { mutateAsync: createBlankRevision } = useCreateBlankRevisionMutation();

  const {
    updateChatThumbnailMutation: { mutateAsync: updateChatThumbnail },
  } = useUpdateChatThumbnailMutation();

  const docRevisions = useMemo(
    () => docRevisionsData ?? [],
    [docRevisionsData]
  );

  const lastUpdatedRevision = useMemo(() => {
    if (!docRevisionsData?.length) return null;
    return [...docRevisionsData].sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )[0];
  }, [docRevisionsData]);

  const logoutHandler = useLogout();

  const {
    messages,
    loading,
    sendMessage: sendMessageForStream,
    stopMessage,
    regenerateMessage: regenerateMessageFunction,
    error,
    appendMessages,
    hasToolCallAfterToken,
    currentToolName,
  } = useDocsAgent({
    id,
    setContent,
    tools: toolCalls,
  });

  const { aggregator } = useAnalyticsContext();
  const { email, userId, userAccountStatus, userPlanPeriod, userPlan } =
    useUserAnalyticsInfo();
  const { deviceType, page, source, slug } = useHistoryContext();

  const trackAction: TrackActionFunction = useCallback((action) => {
    const state = sessionStateRef.current;
    if (typeof state[action] === 'boolean') {
      (state[action] as boolean) = true;
    }
  }, []);

  const trackDetail: TrackDetailFunction = useCallback((key, value) => {
    const state = sessionStateRef.current;

    if (key === SessionDetailKey.MARGIN) {
      Object.assign(state, { [key]: value });
    } else {
      if (Array.isArray(value)) return;
      const currentValue = state[key];
      if (Array.isArray(currentValue)) {
        const arr = currentValue as (string | number)[];
        if (!arr.includes(value)) {
          arr.push(value);
        }
      } else {
        Object.assign(state, { [key]: value });
      }
    }
  }, []);

  const startDocumentSession = useCallback(() => {
    if (previousIdRef.current === id) {
      sessionStateRef.current = createInitialSessionState();
      initialTokensCapturedRef.current = false;
    }
  }, [id]);

  const logSession = useCallback(() => {
    const state = sessionStateRef.current;

    const hasActivity =
      state.aiDocsGenerationsCount > 0 ||
      hasEditedDoc ||
      state.tokensConsumed > 0;

    if (!hasActivity) return;

    const inspirationStored = sessionStorage.getItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_INSPIRATION_USED
    );

    if (inspirationStored)
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_INSPIRATION_USED
      );

    const templateName = sessionStorage.getItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_TEMPLATE_NAME
    );

    const inspirationUsed = !!templateName;

    if (templateName)
      sessionStorage.removeItem(
        ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_TEMPLATE_NAME
      );

    aggregator.log(
      ANALYTIC_EVENTS.ai_docs_session_completed.withProperties({
        user_edited_doc: hasEditedDoc,
        zoom_used: state.zoomUsed,
        font_used: state.fontUsed,
        font_size: state.fontSize,
        bold_used: state.boldUsed,
        italic_used: state.italicUsed,
        underline_used: state.underlineUsed,
        strikethrough_used: state.strikethroughUsed,
        paragraph_allignment: state.paragraphAlignment,
        list_used: state.listUsed,
        increase_indent: state.increaseIndent,
        decrease_indent: state.decreaseIndent,
        template_name: templateName ?? '',
        inspiration_used: inspirationUsed,
        inspiration_category: templateName ? (inspirationStored ?? 'All') : '',
        line_height: state.lineHeight,
        margin: state.margin,
        hyperlink_used: state.hyperlinkUsed,
        image_upload_used: state.imageUploadUsed,
        table_insert: state.tableInsert,
        table_size: state.tableSize,
        quick_actions: state.quickActions,
        table_options: state.tableOptions,
        table_options_used: state.tableOptionsUsed,
        ai_docs_generations_count: state.aiDocsGenerationsCount,
        email,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        user_plan: userPlan,
        tokens_consumed: state.tokensConsumed,
        tokens_remaining: credits,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );
    setHasEditedDoc(false);
    startDocumentSession();
  }, [
    aggregator,
    email,
    userAccountStatus,
    userPlan,
    deviceType,
    credits,
    startDocumentSession,
    userPlanPeriod,
    hasEditedDoc,
  ]);

  const logAnalytics = useCallback(
    ({
      promptText,
      files,
      messageId,
      page_name: pageName,
      source: sourceAtSend,
      slug: slugAtSend,
    }: NonNullable<PendingAnalyticsRef>) => {
      const fileUploadTypes = files
        .map((file) => file.mimetype.split('/').pop())
        .filter((type): type is string => !!type);

      const inspirationStored = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_INSPIRATION_USED
      );

      const templateName = sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_TEMPLATE_NAME
      );
      const inspirationUsed = !!templateName;

      const tokensRemaining = credits ?? 0;

      aggregator.log(
        ANALYTIC_EVENTS.ai_docs_generation_v1.withProperties({
          user_prompt_text: promptText,
          processing_error: error ?? undefined,
          processing_status: error
            ? ProcessingStatus.FAILURE
            : ProcessingStatus.SUCCESS,
          no_of_files_uploaded: fileUploadTypes.length,
          upload_file_type: fileUploadTypes,
          upload_used: fileUploadTypes.length > 0,
          inspiration_used: inspirationUsed,
          inspiration_category: templateName
            ? (inspirationStored ?? 'All')
            : '',
          template_name: templateName ?? '',
          chat_id: id,
          message_id: messageId,
          user_id: userId,
          email,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          user_plan: userPlan,
          ai_doc_queries_remaining: tokensRemaining,
          page_name: pageName,
          source: sourceAtSend,
          slug: slugAtSend,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    },
    [
      aggregator,
      error,
      id,
      userId,
      email,
      userAccountStatus,
      userPlanPeriod,
      credits,
      userPlan,
      deviceType,
    ]
  );

  const sendMessage = useCallback(
    async ({
      prompt,
      files = [],
      sendWithSelection = false,
      isChatModeOverride,
      ephemeral = false,
    }: SendMessageParams) => {
      const selectionInfo = getCurrentSelectionInfo();

      const userMessage: UserMessage = {
        id: generateId(),
        role: 'user',
        selection_info: sendWithSelection ? selectionInfo : undefined,
        content: [
          ...(prompt
            ? [
                {
                  type: 'text' as const,
                  text: prompt,
                },
              ]
            : []),
          ...files,
        ],
        ephemeral,
      };

      if (!user) {
        const redirectURL = new URL(
          ABSOLUTE_ROUTES.DOCS,
          window.location.origin
        );

        setCarryForward({
          prompt,
          files,
          feature: FeatureList.AI_DOCS,
          isChatMode,
        });

        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }

      await handleTokenRestore({ logoutHandler });

      const htmlContent = getContent();

      setDocsEditorEditable(false);

      const tokensBefore = credits ?? 0;
      const generationsCountBefore = docRevisions.length;

      await sendMessageForStream(
        userMessage,
        htmlContent,
        isChatModeOverride ?? isChatMode,
        ephemeral
      );

      pendingAnalyticsRef.current = {
        promptText: prompt,
        files,
        messageId: userMessage.id,
        tokensBefore,
        generationsCountBefore,
        page_name: page,
        source,
        slug,
      };

      updateServiceFeedbackState(FeatureList.AI_DOCS);

      const revisionsData = await queryClient.fetchQuery<GetRevisionsResponse>({
        queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS, id],
        staleTime: 0,
      });
      const freshRevisionsCount = revisionsData.revisions.length;

      setCurrentRevision(lastUpdatedRevision);

      try {
        if (editor?.view.dom) {
          await updateChatThumbnail({
            chatId: id,
            thumbnail: editor.view.dom,
          });
        }
      } catch {
        //
      }

      if (!params.id) {
        router.push(`${ABSOLUTE_ROUTES.DOCS}/${id}`);
      }

      setDocsEditorEditable(true);

      const shouldSaveTitle =
        ((messages.length === 0 && docRevisions.length === 0) ||
          freshRevisionsCount === 1) &&
        isHistoryActive;

      if (shouldSaveTitle) {
        try {
          await saveChatTitle({
            id,
            messages: [userMessage],
            htmlDocument: htmlContent ?? '',
          });
          syncUnifiedChatHistory();
        } catch {
          toast.error('Error saving chat title');
        }
      }

      if (!isHistoryChat && messages.length !== 0) {
        syncUnifiedChatHistory();
      }
    },
    [
      sendMessageForStream,
      id,
      params.id,
      router,
      logoutHandler,
      user,
      getContent,
      getCurrentSelectionInfo,
      queryClient,
      setDocsEditorEditable,
      messages,
      isHistoryActive,
      isHistoryChat,
      syncUnifiedChatHistory,
      docRevisions.length,
      setCarryForward,
      updateChatThumbnail,
      editor?.view.dom,
      lastUpdatedRevision,
      updateServiceFeedbackState,
      credits,
      isChatMode,
      page,
      source,
      slug,
    ]
  );

  const regenerateMessage = useCallback(
    async (messageId: string) => {
      const messageToRegenerate = messages.find(
        (message) => message.id === messageId
      );

      if (!messageToRegenerate) {
        return;
      }

      if (hasConsumedCredits) {
        openDailyLimitDialog();
        return;
      }

      await handleTokenRestore({ logoutHandler });

      setDocsEditorEditable(false);
      await regenerateMessageFunction({
        messageId,
        htmlDocument: getContent(),
        isChatMode,
      });

      await queryClient.invalidateQueries({
        queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS, id],
      });
      setDocsEditorEditable(true);
      if (editor?.view.dom) {
        await updateChatThumbnail({
          chatId: id,
          thumbnail: editor.view.dom,
        });
      }
    },
    [
      regenerateMessageFunction,
      getContent,
      logoutHandler,
      messages,
      updateChatThumbnail,
      id,
      editor?.view.dom,
      queryClient,
      setDocsEditorEditable,
      hasConsumedCredits,
      openDailyLimitDialog,
      isChatMode,
    ]
  );

  const createRevisionHandler = useCallback(
    async (handlerParams?: CreateRevisionParams) => {
      const {
        htmlBody,
        title = 'New Blank Revision',
        shouldOpenEditor = true,
      } = handlerParams || {};

      const htmlContent = htmlBody ?? getContent();

      if (!user) {
        const redirectURL = new URL(
          ABSOLUTE_ROUTES.DOCS,
          window.location.origin
        );

        setCarryForward({
          feature: FeatureList.AI_DOCS,
          html: htmlContent,
          id,
          title,
        });

        router.push(
          getURLWithParams(ABSOLUTE_ROUTES.AUTH, {
            [SEARCH_PARAM_KEYS.REDIRECT]: redirectURL.href,
          })
        );
        return;
      }

      await createBlankRevision({
        id,
        htmlSnapshot: htmlContent,
        summary: title,
      });

      try {
        await saveChatTitle({
          id,
          messages: [],
          htmlDocument: htmlContent,
        });
      } catch {
        toast.error('Error saving chat title');
      } finally {
        syncUnifiedChatHistory();
      }

      const { data: freshRevisions } = await refetchRevisions();
      if (freshRevisions?.length) {
        const latestRevision = [...freshRevisions].sort(
          (a, b) =>
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        )[0];
        setCurrentRevision(latestRevision);
        setContent(latestRevision.html_snapshot || EDITOR_DEFAULT_CONTENT);

        if (shouldOpenEditor) {
          setShouldOpenEditor(true);
        }

        requestAnimationFrame(async () => {
          if (editor?.view.dom) {
            try {
              await updateChatThumbnail({
                chatId: id,
                thumbnail: editor.view.dom,
              });
            } finally {
              syncUnifiedChatHistory();
            }
          }
        });
      }

      if (!params.id) {
        router.push(`${ABSOLUTE_ROUTES.DOCS}/${id}`);
      }
    },
    [
      id,
      getContent,
      createBlankRevision,
      params.id,
      router,
      refetchRevisions,
      syncUnifiedChatHistory,
      setCarryForward,
      user,
      updateChatThumbnail,
      editor?.view.dom,
      setContent,
      setShouldOpenEditor,
    ]
  );

  const handleSetCurrentRevision = useCallback(
    (revision: Revision) => {
      setCurrentRevision(revision);
      setContent(revision?.html_snapshot || EDITOR_DEFAULT_CONTENT);
    },
    [setContent]
  );

  const handleDuplicateChat = useCallback(
    async (htmlBody: string) => {
      setIsDuplicating(true);
      try {
        await createRevisionHandler({
          htmlBody,
          title: `Duplicate - ${currentRevision?.title}`,
        });
      } catch {
        toast.error('Error duplicating chat');
      } finally {
        syncUnifiedChatHistory();
        setIsDuplicating(false);
      }
    },
    [
      createRevisionHandler,
      currentRevision,
      setIsDuplicating,
      syncUnifiedChatHistory,
    ]
  );

  const flushChatHistoryHandler = useCallback(async () => {
    try {
      await flushChatHistory(id);
      appendMessages({ newMessages: [], replace: true });
    } catch {
      toast.error('Error clearing chat memory');
    }
  }, [id, appendMessages]);

  useEffect(() => {
    const isIdChange =
      previousIdRef.current !== null && previousIdRef.current !== id;
    previousIdRef.current = id;

    if (isIdChange) {
      initialContentLoadedRef.current = false;
      revisionContentLoadedRef.current = false;
      setCurrentRevision(null);
      setIsChatHistory(false);
      setContent(EDITOR_DEFAULT_CONTENT);
      setShouldOpenEditor(false);
      logSession();
    }
  }, [id, setContent, logSession, setShouldOpenEditor]);

  const pathname = usePathname();
  const isOnDocsRoute = pathname?.startsWith(ABSOLUTE_ROUTES.DOCS);

  useEffect(() => {
    if (!isHistoryActive) return;
    if (initialContentLoadedRef.current) return;
    // Skip if not on AI Docs route (prevents loading docs messages when on Chat route)
    if (!isOnDocsRoute) return;

    if (id && isHistoryChat && messages.length === 0) {
      const fetchMessages = async () => {
        const data = await getMessages(id);

        const parsedMessages = parseDocsHistoryMessages(
          data.messages,
          setContent,
          toolCalls
        );
        setIsChatHistory(true);
        appendMessages({
          newMessages: parsedMessages,
          replace: true,
        });
        queryClient.invalidateQueries({
          queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS, id],
        });

        initialContentLoadedRef.current = true;
      };

      fetchMessages();
    }
  }, [
    id,
    isHistoryActive,
    isHistoryChat,
    messages.length,
    isOnDocsRoute,
    setContent,
    toolCalls,
    appendMessages,
    queryClient,
  ]);

  useEffect(() => {
    if (lastUpdatedRevision) {
      setCurrentRevision(lastUpdatedRevision);
      if (!revisionContentLoadedRef.current) {
        revisionContentLoadedRef.current = true;
        setContent(lastUpdatedRevision.html_snapshot || EDITOR_DEFAULT_CONTENT);
        if (!isChatHistory && !isHistoryChat) {
          initialContentLoadedRef.current = true;
        }
      }
    }
  }, [lastUpdatedRevision, setContent, isChatHistory, isHistoryChat]);

  useEffect(() => {
    if (!initialTokensCapturedRef.current) {
      sessionStateRef.current.initialTokens = credits ?? 0;
      initialTokensCapturedRef.current = true;
    }
  }, [credits]);

  useEffect(() => {
    if (loading || !pendingAnalyticsRef.current) return;
    const { tokensBefore } = pendingAnalyticsRef.current;

    if (credits) {
      const tokensAfter = credits;
      const tokensUsed = tokensBefore - tokensAfter;

      if (tokensUsed > 0) {
        sessionStateRef.current.tokensConsumed += tokensUsed;
      }
      sessionStateRef.current.aiDocsGenerationsCount += 1;
      logAnalytics(pendingAnalyticsRef.current);
    }

    pendingAnalyticsRef.current = null;
  }, [loading, credits, docRevisions.length, logAnalytics]);

  const value = useMemo(
    () => ({
      id,
      messages,
      loading,
      error,
      sendMessage,
      stopMessage,
      regenerateMessage,
      showSelectionInPromptBox,
      setHasEditedDoc,
      setShowSelectionInPromptBox,
      docRevisions,
      currentRevision,
      setCurrentRevision: handleSetCurrentRevision,
      createRevisionHandler,
      flushChatHistoryHandler,
      isChatHistory,
      hasEditedDoc,
      hasToolCallAfterToken,
      currentToolName,
      trackAction,
      trackDetail,
      logSession,
      startDocumentSession,
      handleDuplicateChat,
      isChatMode,
      setIsChatMode,
    }),
    [
      id,
      messages,
      loading,
      error,
      sendMessage,
      stopMessage,
      regenerateMessage,
      showSelectionInPromptBox,
      docRevisions,
      hasEditedDoc,
      setHasEditedDoc,
      currentRevision,
      handleSetCurrentRevision,
      createRevisionHandler,
      flushChatHistoryHandler,
      isChatHistory,
      hasToolCallAfterToken,
      currentToolName,
      trackAction,
      trackDetail,
      logSession,
      startDocumentSession,
      handleDuplicateChat,
      isChatMode,
      setIsChatMode,
    ]
  );

  return <DocsChatContext value={value}>{children}</DocsChatContext>;
};

export const useDocsChatContext = () => {
  const context = use(DocsChatContext);
  if (!context) {
    throw new Error(
      'useDocsChatContext must be used within a DocsChatProvider'
    );
  }
  return context;
};
