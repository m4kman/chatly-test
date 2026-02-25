import type { UserMessage } from '../../chat-messages-list.types';
import type { UIMessage } from '@/types/chat';
import { MESSAGE_ROLES } from '@repo/constants/common';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { TOTAL_IMAGE_GEN_TOUCHPOINT_COUNT } from '@/constants/chat';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useImageGenTouchpointPersona } from '@/hooks/chats/image-gen-touchpoint/use-image-gen-touchpoint-persona';
import { useIsImageGenTouchPointFeatureEnabled } from '@/hooks/chats/image-gen-touchpoint/use-is-image-gen-touch-point-feature-enabled';
import { useCarryForward } from '@/hooks/use-carry-forward';
import { useUtmModel } from '@/hooks/use-utm-model';
import { getUtmPlan } from '@/utils/utm';

interface UseImageGenTouchPointProps {
  messageId: UIMessage['id'];
  userMessage: UserMessage;
  forceShow?: boolean;
}
export const useImageGenTouchPoint = ({
  messageId,
  userMessage,
  forceShow = false,
}: UseImageGenTouchPointProps) => {
  const [showTouchpoint, setShowTouchpoint] = useState(false);

  const router = useRouter();

  const { id: chatId } = useChatContext();

  const { isUtmModelFlow } = useUtmModel();
  const { isUtmPlanBasic } = getUtmPlan();

  const { isLandingPageChat } = useChatConfigContext();

  const isFeatureEnabled = useIsImageGenTouchPointFeatureEnabled();

  const defaultIGTouchpointModel = useRemoteConfigStoreContext(
    (state) => state.defaultIGTouchpointModel
  );

  const { setCarryForward } = useCarryForward();

  const {
    isPersonaInfoLoading,
    personaInfo,
    storeImageGenTouchPoints,
    registerUserInteraction,
  } = useImageGenTouchpointPersona();

  const hideImageGenTouchPointPermanently = useCallback(() => {
    setShowTouchpoint(false);
    registerUserInteraction();
  }, [registerUserInteraction]);

  const onCarryForward = useCallback(() => {
    if (userMessage.role !== MESSAGE_ROLES.USER) return;

    const prompt = userMessage.content.reduce(
      (p, msg) => (msg.type === 'text' ? p + msg.text : p),
      ''
    );

    setCarryForward(
      { prompt, files: [], feature: FeatureList.IMAGE_GENERATION },
      SESSION_STORAGE_KEYS.IMAGE_GEN_CARRY_FORWARD
    );

    const url = new URL(window.location.origin + ABSOLUTE_ROUTES.IMAGE);

    url.searchParams.append(
      IMAGE_GEN_SEARCH_PARAMS.MODEL,
      defaultIGTouchpointModel
    );

    hideImageGenTouchPointPermanently();

    router.push(url.toString());
  }, [
    userMessage.role,
    userMessage.content,
    defaultIGTouchpointModel,
    setCarryForward,
    hideImageGenTouchPointPermanently,
    router,
  ]);

  const onClose = useCallback(() => {
    hideImageGenTouchPointPermanently();
  }, [hideImageGenTouchPointPermanently]);

  useEffect(() => {
    if (forceShow) {
      setShowTouchpoint(true);
      return;
    }

    const determineTouchpointVisibility = () => {
      const touchpointId = `${chatId}:${messageId}`;
      const touchpoints = personaInfo?.persona?.imageGenTouchpoints?.ids ?? [];

      if (
        !isFeatureEnabled ||
        isUtmPlanBasic ||
        isUtmModelFlow ||
        isLandingPageChat ||
        isPersonaInfoLoading ||
        personaInfo?.persona?.imageGenTouchpoints?.hasInteracted ||
        touchpoints.length >= TOTAL_IMAGE_GEN_TOUCHPOINT_COUNT
      )
        return false;

      if (touchpoints.find((id) => id === touchpointId)) return true;

      touchpoints.push(touchpointId);
      storeImageGenTouchPoints(touchpoints);

      return true;
    };

    const isVisible = determineTouchpointVisibility();
    setShowTouchpoint(isVisible);
  }, [
    forceShow,
    isUtmPlanBasic,
    isUtmModelFlow,
    isLandingPageChat,
    isFeatureEnabled,
    messageId,
    isPersonaInfoLoading,
    personaInfo?.persona?.imageGenTouchpoints,
    chatId,
    storeImageGenTouchPoints,
  ]);

  return {
    showTouchpoint,
    onCarryForward,
    onClose,
  };
};
