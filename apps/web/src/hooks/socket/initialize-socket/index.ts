import { clientEnv } from '@repo/env/client';
import { Centrifuge } from 'centrifuge';
import { useEffect, useState } from 'react';

import { useOrganizationContext } from '@/contexts/organization-context';
import { useUserStoreContext } from '@/stores/user-store';
import { getUserToken } from '@/utils/auth/token';

import { useOrganizationSocketEventHandler } from '../organization-socket-event-handler';
import { useSocketEventHandler } from '../socket-event-handler';
import { useSubscribeToChannel } from '../subscribe-channel';

export const useInitializeSocket = () => {
  const { handleSocketEvent } = useSocketEventHandler();
  const { handleOrganizationSocketEvent } =
    useOrganizationSocketEventHandler();
  const [centrifuge, setCentrifuge] = useState<Centrifuge | null>(null);
  const user = useUserStoreContext((state) => state.user);
  const { selectedOrganization } = useOrganizationContext();

  useSubscribeToChannel({
    centrifuge,
    channel: user?.id ? `user:${user.id}` : null,
    handleSocketPublication: handleSocketEvent,
  });

  useSubscribeToChannel({
    centrifuge,
    channel: selectedOrganization?.id
      ? `org:${selectedOrganization.id}`
      : null,
    handleSocketPublication: handleOrganizationSocketEvent,
  });

  useEffect(() => {
    if (!user?.id) return () => {};

    const centrifugeLocal = new Centrifuge(
      clientEnv.NEXT_PUBLIC_REALTIME_API_URL,
      {
        token: getUserToken(),
      }
    );

    centrifugeLocal
      .on('connecting', () => {})
      .on('connected', () => {})
      .on('disconnected', () => {})
      .connect();

    setCentrifuge(centrifugeLocal);

    return () => {
      if (centrifugeLocal) {
        centrifugeLocal.disconnect();
        setCentrifuge(null);
      }
    };
  }, [user?.id]);

  return null;
};
