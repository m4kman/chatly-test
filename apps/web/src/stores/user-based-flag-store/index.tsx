'use client';

import type { UserBasedFlagMap } from '@repo/constants/user-based-flags';
import type { UserBasedFlagsStore } from './user-based-flag-store.types';
import type { GetAllUserFlagsResponse } from '@/services/user-based-flag-services/user-based-flag-services.types';

import { createContext, use, useEffect, useState } from 'react';

import { create, useStore } from 'zustand';
import { useAllUserFlags } from '@/hooks/user-based-flags/use-all-user-flags';

const DEFAULT_FLAGS_STATE: GetAllUserFlagsResponse = { flags: [] };

const buildFlagsMap = (
  flags: GetAllUserFlagsResponse['flags']
): UserBasedFlagMap =>
  flags.reduce((acc, flag) => {
    acc[flag.name] = flag.status;
    return acc;
  }, {} as UserBasedFlagMap);

const createUserBasedFlagsStore = ({ flags }: GetAllUserFlagsResponse) => {
  return create<UserBasedFlagsStore>((set) => ({
    flags: buildFlagsMap(flags),

    setFlag: (flagName, value) => {
      set((state) => ({
        flags: { ...state.flags, [flagName]: value },
      }));
    },
  }));
};

export const UserBasedFlagsStoreContext = createContext<ReturnType<
  typeof createUserBasedFlagsStore
> | null>(null);

export const useUserBasedFlagsStoreContext = <T,>(
  selector: (state: UserBasedFlagsStore) => T
): T => {
  const store = use(UserBasedFlagsStoreContext);
  if (!store) {
    throw new Error(
      'useUserBasedFlagsStoreContext must be used within a UserBasedFlagsStoreProvider'
    );
  }
  return useStore(store, selector);
};

export const UserBasedFlagsStoreProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data: userBasedFlagsValues } = useAllUserFlags();
  const [store] = useState(() =>
    createUserBasedFlagsStore(userBasedFlagsValues ?? DEFAULT_FLAGS_STATE)
  );

  useEffect(() => {
    if (userBasedFlagsValues) {
      store.setState({ flags: buildFlagsMap(userBasedFlagsValues.flags) });
    }
  }, [userBasedFlagsValues, store]);

  return (
    <UserBasedFlagsStoreContext value={store}>
      {children}
    </UserBasedFlagsStoreContext>
  );
};
