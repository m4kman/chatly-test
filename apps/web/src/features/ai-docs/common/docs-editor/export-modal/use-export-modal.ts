import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { DocumentFormat } from '@/constants/docs';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { useExportAnalytics } from '@/hooks/analytics/use-export-analytics';
import {
  DEFAULT_PROMPT_TEXT,
  DEFAULT_UPLOAD_FILE_TYPES,
  ExportTrigger,
} from '@/hooks/analytics/use-export-analytics.constants';

import { FILE_TYPES } from './export-modal.constants';

export const useExportModal = () => {
  const [fileTypeOption, setFileTypeOption] = useState<
    (typeof FILE_TYPES)[number]
  >(FILE_TYPES[0]);
  const { isOpen, closeDialog } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.DOC_EXPORT_MODAL),
      closeDialog: state.closeDialog,
    }))
  );
  const { messages, currentRevision } = useDocsChatContext();
  const { exportDoc, isDownloading } = useDocsEditorContext();
  const { trackExport, getPromptAndFileTypes } = useExportAnalytics();

  const closeExportModal = useCallback(
    () => closeDialog(DialogName.DOC_EXPORT_MODAL),
    [closeDialog]
  );

  const handleExport = useCallback(async () => {
    await exportDoc({
      format: fileTypeOption.value,
      docName: currentRevision?.title || 'document',
    });
    closeExportModal();
    setFileTypeOption(FILE_TYPES[0]);

    const lastUserMessage = messages.findLast((m) => m.role === 'user');
    const trigger =
      fileTypeOption.value === DocumentFormat.HTML
        ? ExportTrigger.EXPORT_HTML
        : ExportTrigger.EXPORT_PDF;

    if (!lastUserMessage) {
      trackExport({
        feature: FeatureList.AI_DOCS,
        trigger,
        prompt_text: DEFAULT_PROMPT_TEXT,
        upload_file_type: DEFAULT_UPLOAD_FILE_TYPES,
      });
      return;
    }

    const { promptText, uploadFileTypes } =
      getPromptAndFileTypes(lastUserMessage);

    trackExport({
      feature: FeatureList.AI_DOCS,
      trigger,
      prompt_text: promptText,
      upload_file_type: uploadFileTypes,
    });
  }, [
    exportDoc,
    fileTypeOption.value,
    currentRevision?.title,
    closeExportModal,
    setFileTypeOption,
    trackExport,
    getPromptAndFileTypes,
    messages,
  ]);

  return {
    isOpen,
    closeDialog: closeExportModal,
    fileTypeOption,
    setFileTypeOption,
    handleExport,
    isDownloading,
  };
};
