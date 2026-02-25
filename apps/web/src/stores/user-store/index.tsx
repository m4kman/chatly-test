'use client';

import type { User } from '@repo/types/user';
import type { FC, PropsWithChildren } from 'react';
import type { UserAction, UserState } from './user-store.types';

import { createContext, use, useEffect, useState } from 'react';

import { create, useStore } from 'zustand';
import { useGetUserSubscription } from '@/hooks/subscription/use-get-user-subscription';
import { removeAuthTokens } from '@/utils/auth/token';
import { checkIsUserExternal } from '@/utils/user/client';
import { useOrganizationStore } from '../organization-store';

type UserStore = UserState & UserAction;

const DEFAULT_USER_STATE: UserState = {
  user: null,
  subscription: null,
  hasSharedStripe: false,
  isSubscriptionHydrated: false,
  isExternalUser: false,
};

const createStore = (initialState: UserState) =>
  create<UserStore>()((set) => ({
    ...initialState,
    setUser: (user) => set({ user }),
    setSubscription: (subscription) => {
      set({ subscription });
    },
    loginUser: ({ user }) => {
      set(() => ({
        user,
      }));
    },
    logoutUser: () => {
      removeAuthTokens();
      set(() => ({
        user: null,
        subscription: null,
        isSubscriptionHydrated: false,
      }));
    },
  }));

const UserStoreContext = createContext<ReturnType<typeof createStore> | null>(
  null
);

export const useUserStoreContext = <T,>(
  selector: (state: UserStore) => T
): T => {
  const store = use(UserStoreContext);
  if (!store) {
    throw new Error(
      'useUserStoreContext must be used within a UserStoreProvider'
    );
  }
  return useStore(store, selector);
};

export const UserStoreProvider: FC<
  PropsWithChildren<{ user: User | null }>
> = ({ children, user }) => {
  const organizationId = useOrganizationStore((state) => state.organizationId);

  const { data: userSubscription } = useGetUserSubscription({
    orgId: organizationId ?? '',
    enabled: !!user,
  });

  const [store] = useState(() => createStore({ ...DEFAULT_USER_STATE, user }));

  useEffect(() => {
    if (user && userSubscription) {
      store.setState({
        ...store.getState(),
        subscription: userSubscription.subscription,
        hasSharedStripe: userSubscription.useSharedStripe,
        isSubscriptionHydrated: true,
        isExternalUser: checkIsUserExternal(userSubscription.productValidFor),
      });
    }
  }, [user, userSubscription, store]);

  return <UserStoreContext value={store}>{children}</UserStoreContext>;
};

export * from './user-store.types';
