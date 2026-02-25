import { MESSAGE_ROLES } from '@repo/constants/common';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { useDialogStore } from '@repo/stores/dialog-store';
import { getCDNUrl } from '@repo/utils/cdn';
import { useTheme } from 'next-themes';
import { useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useImageDragContext } from '@/contexts/image-drag-context';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useExportAnalytics } from '@/hooks/analytics/use-export-analytics';
import {
  DEFAULT_PROMPT_TEXT,
  DEFAULT_UPLOAD_FILE_TYPES,
  ExportTrigger,
} from '@/hooks/analytics/use-export-analytics.constants';
import { useAssetDownload } from '@/hooks/use-asset-download';

export const useImageGeneratedAsset = ({
  assetId,
  messageId,
  assetUrl,
  thumbnailUrl,
}: {
  assetId: string;
  messageId: string;
  assetUrl: string;
  thumbnailUrl: string;
}) => {
  const { resolvedTheme } = useTheme();
  const [, setQueryState] = useQueryState('id');
  const { handleAssetDownload: handleDownload } = useAssetDownload();
  const { getPromptAndFileTypes, trackExport } = useExportAnalytics();
  const [isPromptCopied, setisPromptCopied] = useState(false);
  const dragPreviewRef = useRef<HTMLDivElement>(null);
  const { messages, regenerateMessage, loading } = useImageGenContext();
  const openDialog = useDialogStore((state) => state.openDialog);
  const { startDragging, stopDragging } = useImageDragContext();

  const previousUserMessage = useMemo(() => {
    if (!messages.length) return null;

    const index = messages.findIndex((m) => m.id === messageId);
    if (index <= 0) return null;

    const prev = messages[index - 1];
    return prev?.role === MESSAGE_ROLES.USER ? prev : null;
  }, [messages, messageId]);

  const backgroundUrl = useMemo(
    () =>
      resolvedTheme === 'dark'
        ? getCDNUrl('images/image-gen-v2/artifact-bg-dark.webp')
        : getCDNUrl('images/image-gen-v2/artifact-bg.webp'),
    [resolvedTheme]
  );

  const handleAssetClick = useCallback(() => {
    setQueryState(assetId);
    openDialog(DialogName.FULL_VIEW_IMAGE_DIALOG);
  }, [assetId, openDialog, setQueryState]);

  const handleAssetDownload = useCallback(
    (url: string) => {
      handleDownload(url);

      if (previousUserMessage?.role !== MESSAGE_ROLES.USER) {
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
    },
    [handleDownload, previousUserMessage, trackExport, getPromptAndFileTypes]
  );

  const handleRegenerate = useCallback(() => {
    if (!previousUserMessage) return;

    regenerateMessage(previousUserMessage.id);
  }, [regenerateMessage, previousUserMessage]);

  const copyPrompt = useCallback(() => {
    if (!previousUserMessage?.content) return;

    navigator.clipboard.writeText(previousUserMessage.content);
    setisPromptCopied(true);
  }, [previousUserMessage]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData(
      'application/json',
      JSON.stringify({
        assetUrl,
        thumbnailUrl,
        assetId,
        messageId,
      })
    );

    if (dragPreviewRef.current) {
      e.dataTransfer.setDragImage(dragPreviewRef.current, 8, -8);
    }

    startDragging();
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPromptCopied) {
      timer = setTimeout(() => {
        setisPromptCopied(false);
      }, 3000);
    }

    return () => timer && clearTimeout(timer);
  }, [isPromptCopied]);

  return {
    backgroundUrl,
    handleAssetClick,
    handleAssetDownload,
    handleRegenerate,
    copyPrompt,
    isPromptCopied,
    loading,
    dragPreviewRef,
    handleDragStart,
    previousUserMessage,
    stopDragging,
  };
};
