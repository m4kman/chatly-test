import { PageName } from '@repo/constants/analytic-events/page-name';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useIsClient } from 'usehooks-ts';
import { useSidebar } from '@/components/sidebar';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useHistoryContext } from '@/contexts/history-context';
import {
  useIsDesktop,
  useIsDesktopSmall,
  useIsTablet,
} from '@/hooks/media-query';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUserStoreContext } from '@/stores/user-store';

export const useAiDocsLayout = () => {
  const greetings = useRemoteConfigStoreContext((state) => state.greetings);
  const user = useUserStoreContext((state) => state.user);
  const [isEditorBottomSheetOpen, setIsEditorBottomSheetOpen] = useState(true);
  const { isSidebarOpen, setOpen: setSidebarOpen } = useSidebar();

  const isClient = useIsClient();
  const router = useRouter();

  const { readCarryForward, clearCarryForward } = useCarryForward();

  const isDesktopSmall = useIsDesktopSmall();
  const isDesktop = useIsDesktop();
  const isTablet = useIsTablet();

  const {
    messages,
    docRevisions,
    createRevisionHandler,
    sendMessage,
    setIsChatMode,
  } = useDocsChatContext();

  const { aggregator } = useAnalyticsContext();
  const { page, email, userId, source, slug, userPlan } =
    useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();
  const hasLoggedPageViewRef = useRef(false);

  useEffect(() => {
    if (page !== PageName.AI_DOCS) {
      hasLoggedPageViewRef.current = false;
      return;
    }
    if (hasLoggedPageViewRef.current) return;
    hasLoggedPageViewRef.current = true;

    const logPageView = () => {
      aggregator.log(
        ANALYTIC_EVENTS.ai_docs_pageview.withProperties({
          page_name: page,
          slug,
          email,
          user_id: userId,
          source,
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    };

    logPageView();
  }, [page, slug, email, userId, source, userPlan, deviceType, aggregator]);

  useEffect(() => {
    if (isClient && user) {
      const carryForwardData = readCarryForward();

      if (
        !carryForwardData ||
        carryForwardData?.feature !== FeatureList.AI_DOCS
      )
        return;

      if (carryForwardData?.html && carryForwardData.title) {
        router.push(`${ABSOLUTE_ROUTES.DOCS}/${carryForwardData.id}`);

        createRevisionHandler({
          htmlBody: carryForwardData.html,
          title: carryForwardData.title,
        });
      } else if (carryForwardData?.prompt) {
        if (carryForwardData?.isChatMode) {
          setIsChatMode(true);
        }
        sendMessage({
          prompt: carryForwardData.prompt,
          files: carryForwardData.files ?? [],
          sendWithSelection: false,
          isChatModeOverride: !!carryForwardData?.isChatMode,
        });
      }
      clearCarryForward();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, user]);

  useEffect(() => {
    if ((isClient && (isDesktopSmall || !isDesktop)) || isSidebarOpen) {
      setSidebarOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, isDesktop, isDesktopSmall]);

  return {
    username: user?.name.split(' ')[0],
    isEditorBottomSheetOpen: !isDesktopSmall && isEditorBottomSheetOpen,
    setIsEditorBottomSheetOpen,
    areMessagesEmpty: messages.length === 0 && docRevisions.length === 0,
    isDesktopSmall,
    isMobile: !isTablet && isClient,
    handleTakeMeHome: () => {
      router.push(ABSOLUTE_ROUTES.ROOT);
    },
    greetings: greetings.docs,
  };
};
