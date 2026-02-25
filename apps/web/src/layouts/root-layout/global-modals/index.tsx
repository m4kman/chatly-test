'use client';

import { useGlobalModals } from './use-global-modals';
import { WithAuthModals } from './with-auth-modals';
import { WithoutAuthModals } from './without-auth-modals';

export const GlobalModals = () => {
  const { user } = useGlobalModals();
  if (!user) return <WithoutAuthModals />;

  return <WithAuthModals />;
};
