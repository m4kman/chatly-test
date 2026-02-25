'use client';

import type { SupportWidgetProps } from '@repo/types/chatbase';
import type { FC } from 'react';
import { SUPPORT_WIDGET_DEFAULT_PROPS } from '@repo/types/chatbase';

import { useIsDesktopSmall } from '@/hooks/media-query';
import { useSupportWidget } from '@/hooks/use-support-widget';
import { ChatbaseScript } from '@/layouts/root-layout/body-scripts/chatbase-script';
import { useUserStoreContext } from '@/stores/user-store';

export const SupportWidget: FC<SupportWidgetProps> = ({
  requirePremium = SUPPORT_WIDGET_DEFAULT_PROPS.requirePremium,
  alignment = SUPPORT_WIDGET_DEFAULT_PROPS.alignment,
  userIdHash = SUPPORT_WIDGET_DEFAULT_PROPS.userIdHash,
}) => {
  const { chatbaseEnabled, hideWidget } = useSupportWidget(requirePremium);
  const user = useUserStoreContext((state) => state.user);

  const isLaptop = useIsDesktopSmall();

  if (chatbaseEnabled && user) {
    return (
      <ChatbaseScript
        hideWidget={hideWidget}
        alignment={alignment}
        userIdHash={userIdHash}
        user={user}
        isLaptop={isLaptop}
      />
    );
  }

  return null;
};
