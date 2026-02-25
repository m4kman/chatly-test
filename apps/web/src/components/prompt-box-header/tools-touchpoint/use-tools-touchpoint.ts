'use client';

import type { ToolsTouchpoint } from '@repo/types/remote-config';

import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';

import { toast } from '@/components/toast';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useGenerateImagineHash } from '@/hooks/auth/use-generate-imagine-hash';
import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useProItem } from '@/hooks/use-pro-item';
import { useTriggerAuthIfNoUser } from '@/hooks/use-trigger-auth';

export const useToolsTouchpoint = () => {
  const toolsTouchpoint = useRemoteConfigStoreContext(
    (state) => state.toolsTouchpoint
  );

  const { imageGenModels } = useCurrentPageModels();
  const { setCurrentImageGenModel } = useImageGenConfigContext();
  const { checkProAccessRequirement } = useProItem();
  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();
  const openDialog = useDialogStore((state) => state.openDialog);
  const router = useRouter();
  const pathname = usePathname();

  const { mutateAsync: generateImagineHashMutation } =
    useGenerateImagineHash();
  const [pendingImagineItem, setPendingImagineItem] = useState<string | null>(
    null
  );

  const filteredItems = useMemo(() => {
    return toolsTouchpoint.filter((item) => {
      if (item.visibleOnRoute.length === 0) return true;
      return item.visibleOnRoute.includes(pathname);
    });
  }, [toolsTouchpoint, pathname]);

  const isProItem = useCallback(
    (item: ToolsTouchpoint) => {
      return item.isPro && checkProAccessRequirement({ isPro: item.isPro });
    },
    [checkProAccessRequirement]
  );

  const handleItemClick = (item: ToolsTouchpoint) => {
    if (isProItem(item)) {
      triggerAuthIfNoUser();

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        item.title
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.NEW_CHAT_MENU
      );

      openDialog(DialogName.PRO_MODAL);
      return;
    }

    if (item.styleId) {
      const model = imageGenModels.find(
        (model) => Number(model.styleId) === item.styleId
      );
      if (!model) return;

      setCurrentImageGenModel(model);
      return;
    }

    if (item.isImagine) {
      setPendingImagineItem(item.title);
      generateImagineHashMutation(undefined, {
        onSuccess: (response) => {
          if (response.code === 'error') {
            toast.error('Failed to redirect. Try again later.');
            return;
          }

          const hashParam = `hash=${response.data?.result.hash}`;
          const separator = item.link.includes('?') ? '&' : '?';
          window.open(`${item.link}${separator}${hashParam}`, '_blank');
        },
        onSettled: () => {
          setPendingImagineItem(null);
        },
      });
      return;
    }

    if (item.target === 'self') {
      router.push(item.link);
    } else {
      window.open(item.link, item.target);
    }
  };

  return {
    filteredItems,
    isProItem,
    handleItemClick,
    pendingImagineItem,
  };
};
