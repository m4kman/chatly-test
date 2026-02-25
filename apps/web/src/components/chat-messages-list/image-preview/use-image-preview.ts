import type { MouseEvent, MouseEventHandler } from 'react';
import type {
  ImageDimensions,
  ImagePreviewReturn,
  UseImagePreviewParams,
} from './image-preview.types';
import { MESSAGE_ROLES } from '@repo/constants/common';
import { FeatureList } from '@repo/constants/features';
import { useEffect, useState } from 'react';

import useDownloader from 'react-use-downloader';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatContext } from '@/contexts/chat-context';
import { useExportAnalytics } from '@/hooks/analytics/use-export-analytics';

import {
  DEFAULT_PROMPT_TEXT,
  DEFAULT_UPLOAD_FILE_TYPES,
  ExportTrigger,
} from '@/hooks/analytics/use-export-analytics.constants';

// Module-level cache persists across component mounts
const imageCache = new Map<string, ImageDimensions>();

const DEFAULT_DIMENSIONS: ImageDimensions = {
  width: null,
  height: null,
  aspectRatio: null,
  isPortrait: false,
  isLandscape: false,
};

const getInitialState = (src: string | undefined) => {
  const cached = src ? imageCache.get(src) : undefined;

  return {
    dimensions: cached ?? DEFAULT_DIMENSIONS,
    isLoading: !cached,
    isError: false,
  };
};

export const useImagePreview = ({
  src,
  messageId,
}: UseImagePreviewParams): ImagePreviewReturn => {
  const [imageState, setImageState] = useState(() => getInitialState(src));
  const { download, isInProgress, error } = useDownloader();
  const { isLandingPageChat } = useChatConfigContext();
  const { getPromptAndFileTypes, trackExport } = useExportAnalytics();
  const { messages } = useChatContext();

  const handleImageDownload: MouseEventHandler<HTMLButtonElement> = async (
    e: MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    if (isInProgress || !src) {
      return;
    }

    await download(src, `${messageId}.jpg`);

    const relatedSystemResponseIndex = messages.findIndex(
      (m) => m.id === messageId
    );
    const previousUserMessage = messages[relatedSystemResponseIndex - 1];

    if (previousUserMessage.role !== MESSAGE_ROLES.USER) {
      trackExport({
        feature: FeatureList.IMAGE_GENERATION,
        trigger: ExportTrigger.DOWNLOAD_BUTTON,
        prompt_text: DEFAULT_PROMPT_TEXT,
        upload_file_type: DEFAULT_UPLOAD_FILE_TYPES,
      });
      return;
    }

    const { promptText, uploadFileTypes } =
      getPromptAndFileTypes(previousUserMessage);

    trackExport({
      feature: FeatureList.IMAGE_GENERATION,
      trigger: ExportTrigger.DOWNLOAD_BUTTON,
      prompt_text: promptText,
      upload_file_type: uploadFileTypes,
    });
  };

  useEffect(() => {
    if (!src) {
      setImageState({
        dimensions: DEFAULT_DIMENSIONS,
        isLoading: false,
        isError: false,
      });
      return () => {};
    }

    const cached = imageCache.get(src);
    if (cached) {
      setImageState({
        dimensions: cached,
        isLoading: false,
        isError: false,
      });
      return () => {};
    }

    setImageState((prev) => ({
      ...prev,
      isLoading: true,
      isError: false,
    }));

    const img = new Image();
    let isCancelled = false;

    const handleLoad = () => {
      if (isCancelled) return;

      const dimensions: ImageDimensions = {
        width: img.width,
        height: img.height,
        aspectRatio: `${img.width}/${img.height}`,
        isPortrait: img.height > img.width,
        isLandscape: img.width > img.height,
      };

      imageCache.set(src, dimensions);

      setImageState({
        dimensions,
        isLoading: false,
        isError: false,
      });
    };

    const handleError = () => {
      if (isCancelled) return;

      setImageState((prev) => ({
        ...prev,
        isLoading: false,
        isError: true,
      }));
    };

    img.onload = handleLoad;
    img.onerror = handleError;
    img.src = src;

    if (img.complete) {
      handleLoad();
    }

    return () => {
      isCancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return {
    ...imageState.dimensions,
    isImageLoading: imageState.isLoading,
    isImageError: imageState.isError,
    download,
    isInProgress,
    error,
    handleImageDownload,
    isLandingPageChat,
    showImageFallback: imageState.isLoading || imageState.isError,
  };
};
