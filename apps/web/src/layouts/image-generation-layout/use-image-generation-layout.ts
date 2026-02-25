import { PageName } from '@repo/constants/analytic-events/page-name';
import { DialogName } from '@repo/constants/dialogs';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES, SEO_LANDING_PAGES } from '@repo/constants/routes';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUtmModel } from '@/hooks/use-utm-model';

export const useImageGenerationLayout = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { messages } = useImageGenContext();
  const greetings = useRemoteConfigStoreContext((state) => state.greetings);

  const { aggregator } = useAnalyticsContext();

  const { page, email, userId, source, slug, userPlan } =
    useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();
  const hasLoggedPageViewRef = useRef(false);

  useEffect(() => {
    if (page !== PageName.IMAGE_GENERATION) {
      hasLoggedPageViewRef.current = false;
      return;
    }
    if (hasLoggedPageViewRef.current) return;
    hasLoggedPageViewRef.current = true;
    aggregator.log(
      ANALYTIC_EVENTS.image_gen_pageview.withProperties({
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
  }, [page, slug, source, email, userId, userPlan, deviceType, aggregator]);

  const { openDialog, isDialogOpen, closeDialog } = useDialogStore(
    useShallow((state) => ({
      openDialog: state.openDialog,
      isDialogOpen: state.isDialogOpen,
      closeDialog: state.closeDialog,
    }))
  );

  const openOnboardingModal = useCallback(
    () => openDialog(DialogName.IMAGE_GEN_ONBOARDING_MODAL),
    [openDialog]
  );

  const isOnboardingModalOpen = useCallback(
    () => isDialogOpen(DialogName.IMAGE_GEN_ONBOARDING_MODAL),
    [isDialogOpen]
  );

  const closeOnboardingModal = useCallback(
    () => closeDialog(DialogName.IMAGE_GEN_ONBOARDING_MODAL),
    [closeDialog]
  );

  const pathname = usePathname();

  const { isUtmModelFlow } = useUtmModel();

  const shouldNotShowOnboardingModal =
    ABSOLUTE_ROUTES.LANDING_PAGE === pathname ||
    ABSOLUTE_ROUTES.AUTH === pathname ||
    SEO_LANDING_PAGES.some((p) => pathname.includes(p)) ||
    isUtmModelFlow;

  useEffect(() => {
    if (shouldNotShowOnboardingModal) return;

    if (
      localStorage.getItem(
        LOCAL_STORAGE_KEYS.HAS_SEEN_IMAGE_GEN_ONBOARDING_MODAL
      ) !== 'true' &&
      pathname?.includes(ABSOLUTE_ROUTES.IMAGE)
    ) {
      openOnboardingModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (shouldNotShowOnboardingModal) {
      closeOnboardingModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldNotShowOnboardingModal]);

  useEffect(() => {
    if (isOnboardingModalOpen() || isUtmModelFlow) {
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.HAS_SEEN_IMAGE_GEN_ONBOARDING_MODAL,
        'true'
      );
    }
  }, [isOnboardingModalOpen, isUtmModelFlow]);

  return {
    containerRef,
    messages,
    greetings,
  };
};
