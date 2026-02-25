'use client';

import type { UserbackWidget } from '@userback/widget';
import type { FC, PropsWithChildren } from 'react';
import { clientEnv } from '@repo/env/client';
import Userback from '@userback/widget';
import { createContext, use, useEffect, useMemo, useState } from 'react';

import { useUserStoreContext } from '@/stores/user-store';

interface UserbackContextState {
  userback: UserbackWidget | null;
}

const UserbackContext = createContext<UserbackContextState | undefined>(
  undefined
);

export const UserbackProvider: FC<PropsWithChildren> = ({ children }) => {
  const [userback, setUserback] = useState<UserbackWidget | null>(null);

  const user = useUserStoreContext((state) => state.user);

  useEffect(() => {
    const init = async () => {
      if (!user) return;
      const instance = await Userback(clientEnv.NEXT_PUBLIC_USERBACK_TOKEN, {
        user_data: {
          id: user.id,
          info: {
            name: user.name,
            email: user.email,
          },
        },
        autohide: true,
      });
      setUserback(instance);
    };
    init();
  }, [user]);

  const value = useMemo(() => ({ userback }), [userback]);

  return <UserbackContext value={value}>{children}</UserbackContext>;
};

export const useUserbackContext = () => {
  const context = use(UserbackContext);
  if (!context) {
    throw new Error(
      'useUserbackContext must be used within a UserbackProvider'
    );
  }
  return context;
};
