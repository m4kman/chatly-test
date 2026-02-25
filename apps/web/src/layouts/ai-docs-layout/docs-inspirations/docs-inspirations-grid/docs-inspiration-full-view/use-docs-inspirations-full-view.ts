import type { RefObject } from 'react';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useMemo, useRef, useState } from 'react';

import { useOnClickOutside, useWindowSize } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsChatFormContext } from '@/contexts/docs-chat-form-context';
import { IMAGE_GEN_FULL_VIEW_BREAKPOINT_ADJUSTMENT } from '@/features/image-generation/full-view-modal/full-view-carousel/full-view-carousel.constants';
import { useBlurhashStringToDataUrl } from '@/hooks/use-blurhash-string-to-data-url';
import { useContainerAspectDimensions } from '@/hooks/use-container-aspect-dimensions';

interface UseDocsInspirationFullViewParams {
  aspectRatio: string;
  blurhash: string;
}

export const useDocsInspirationFullView = ({
  aspectRatio,
  blurhash,
}: UseDocsInspirationFullViewParams) => {
  const [isLoading, setIsLoading] = useState(false);
  const { createRevisionHandler } = useDocsChatContext();
  const { width, height } = useWindowSize();
  const formHook = useDocsChatFormContext();
  const { isDialogOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen,
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const isFullViewOpen = useMemo(() => {
    return isDialogOpen(DialogName.DOCS_INSPIRATION_FULL_VIEW);
  }, [isDialogOpen]);

  const setIsFullViewOpen = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.DOCS_INSPIRATION_FULL_VIEW, open);
    },
    [setDialogOpen]
  );
  const imageRef = useRef<HTMLDivElement>(null);

  const { calculateAdjustedDimensions, getAdjustedImageDimensions } =
    useContainerAspectDimensions();

  const { adjustedWidth, adjustedHeight } = calculateAdjustedDimensions({
    containerWidth: width,
    containerHeight: height,
    breakpointDimensionAdjustments: IMAGE_GEN_FULL_VIEW_BREAKPOINT_ADJUSTMENT,
  });

  const [aspectRatioWidth, aspectRatioHeight] = (aspectRatio ?? '0:0')
    .split(':')
    .map(Number);

  const { height: requiredHeight, width: requiredWidth } =
    getAdjustedImageDimensions({
      aspectRatio: aspectRatioWidth / aspectRatioHeight,
      containerAdjustedWidth: adjustedWidth,
      containerAdjustedHeight: adjustedHeight,
    });

  useOnClickOutside([imageRef as RefObject<HTMLDivElement>], () => {
    setIsFullViewOpen(false);
  });

  const handleCreateRevisionFromTemplate = async (
    selectedTemplate: DocsTemplate
  ) => {
    setIsLoading(true);
    formHook.reset();

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_TEMPLATE_NAME,
      selectedTemplate.title
    );
    await createRevisionHandler({
      htmlBody: selectedTemplate.html_body,
      title: selectedTemplate.title,
    });
    setIsLoading(false);
    setIsFullViewOpen(false);
  };
  const blurHashDataUrl = useBlurhashStringToDataUrl(blurhash);

  return {
    isLoading,
    requiredWidth,
    requiredHeight,
    isFullViewOpen,
    imageRef,
    handleCreateRevisionFromTemplate,
    blurHashDataUrl,
  };
};
