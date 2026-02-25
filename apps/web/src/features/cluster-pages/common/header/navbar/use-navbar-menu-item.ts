import type { ClusterPagesHeaderConfig } from '@repo/types/remote-config';
import type { ClusterPagesNavbarDropdownType } from '@/types/cluster-pages/navbar';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useLenis } from 'lenis/react';

import { useCallback, useMemo } from 'react';

export const useNavbarMenuItem = (
  clusterPagesHeaderConfig: ClusterPagesHeaderConfig
) => {
  const toggleDialog = useDialogStore((state) => state.toggleDialog);

  const toggleSubscriptionDialog = useCallback(
    () => toggleDialog(DialogName.SUBSCRIPTION_POPUP),
    [toggleDialog]
  );
  const lenis = useLenis();

  const productDropdown = useMemo<ClusterPagesNavbarDropdownType>(
    () =>
      clusterPagesHeaderConfig.navbar.find(
        (item): item is Extract<typeof item, { type: 'dropdown' }> =>
          item.type === 'dropdown' && item.name === 'Product'
      ),
    [clusterPagesHeaderConfig.navbar]
  );

  const aiToolsDropdown = useMemo<ClusterPagesNavbarDropdownType>(
    () =>
      clusterPagesHeaderConfig.navbar.find(
        (item): item is Extract<typeof item, { type: 'dropdown' }> =>
          item.type === 'dropdown' && item.name === 'AI Tools'
      ),
    [clusterPagesHeaderConfig.navbar]
  );

  return {
    productDropdown,
    aiToolsDropdown,
    lenis,
    toggleSubscriptionDialog,
  };
};
