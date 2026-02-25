import { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { useDialogStore } from '@repo/stores/dialog-store';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useBanner } from '@/components/banner/use-banner';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import {
  CHAT_LIMIT_MESSAGE,
  LANDING_PAGE_LIMIT_MESSAGE,
} from './chat-limit-message.constants';

export const useChatLimitMessage = () => {
  const { isLandingPageChat, currentModelInfo } = useChatConfigContext();
  const { isBannerVisible } = useBanner();

  const { logos } = useRemoteConfigStoreContext((state) => state.branding);

  const openDialog = useDialogStore((state) => state.openDialog);

  const message = isLandingPageChat
    ? LANDING_PAGE_LIMIT_MESSAGE
    : CHAT_LIMIT_MESSAGE;
  const redirectLink = isLandingPageChat ? ABSOLUTE_ROUTES.AUTH : '';
  const messageButtonText = isLandingPageChat ? 'Sign In' : 'Upgrade Plan';

  const onClick = isLandingPageChat
    ? () => {}
    : () => {
        sessionStorage.setItem(
          ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
          AtcCtaSource.UPGRADE_PLAN_BUTTON
        );
        sessionStorage.setItem(
          SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
          AddToCartTrigger.UPGRADE_BUTTON
        );
        openDialog(DialogName.SUBSCRIPTION_POPUP);
      };

  return {
    message,
    redirectLink,
    onClick,
    messageButtonText,
    currentModelInfo,
    logos,
    isLandingPageChat,
    isBannerVisible,
  };
};
