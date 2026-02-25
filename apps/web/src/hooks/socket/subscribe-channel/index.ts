import type { Centrifuge, PublicationContext, Subscription } from 'centrifuge';
import { useEffect } from 'react';

import { useUserStoreContext } from '@/stores/user-store';

export const useSubscribeToChannel = ({
  centrifuge,
  channel,
  handleSocketPublication,
}: {
  centrifuge: Centrifuge | null;
  channel: string | null;
  handleSocketPublication: (ctx: PublicationContext) => void;
}) => {
  const user = useUserStoreContext((state) => state.user);
  const hasCentrifugeInitialized = !!centrifuge;

  useEffect(() => {
    const centrifugeLocal = centrifuge;
    if (
      centrifugeLocal == null ||
      !hasCentrifugeInitialized ||
      !user ||
      !channel
    )
      return () => {};

    let subscription: Subscription | null = null;
    const initializerUserChannelSubscription = () => {
      const existingSubscription = centrifugeLocal.getSubscription(channel);

      const sub =
        existingSubscription ?? centrifugeLocal.newSubscription(channel);
      sub
        .on('publication', (ctx) => {
          try {
            handleSocketPublication(ctx);
          } catch {
            /* empty */
          }
        })
        .on('subscribing', () => {})
        .on('subscribed', () => {})
        .on('unsubscribed', () => {})
        .on('join', () => {})
        .on('leave', () => {})
        .subscribe();

      subscription = sub;
    };

    initializerUserChannelSubscription();

    // Cleanup function
    return () => {
      if (subscription) {
        centrifugeLocal.removeSubscription(subscription);
      }
    };
  }, [
    handleSocketPublication,
    hasCentrifugeInitialized,
    centrifuge,
    channel,
    user,
  ]);

  return null;
};
