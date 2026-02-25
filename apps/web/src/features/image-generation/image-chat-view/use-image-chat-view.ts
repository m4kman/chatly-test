import type { ChatFileContent } from '@/types/chat';
import { useCallback } from 'react';

import { v4 as uuidv4 } from 'uuid';
import { toast } from '@/components/toast';
import { useImageDragContext } from '@/contexts/image-drag-context';
import { useImageGenerationFormContext } from '@/contexts/image-generation-form-context';
import { MAX_FILES_ALLOWED_IMAGE_GEN } from '@/hooks/use-file-upload/use-file-upload.constants';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const useImageChatView = () => {
  const { isDraggingImage, stopDragging } = useImageDragContext();
  const formHook = useImageGenerationFormContext();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      stopDragging();

      try {
        const data = e.dataTransfer.getData('application/json');
        if (!data) return;

        const { assetUrl, assetId } = JSON.parse(data);

        const currentFiles =
          formHook.getValues(PromptBoxSchemaKeys.FILES) || [];

        if (currentFiles.length >= MAX_FILES_ALLOWED_IMAGE_GEN) {
          toast.error(
            `You can only upload up to ${MAX_FILES_ALLOWED_IMAGE_GEN} files`
          );
          return;
        }

        const newFile: ChatFileContent = {
          id: uuidv4(),
          name: `image-${assetId}.png`,
          mimetype: 'image/png',
          type: 'image_url',
          file_url: {
            url: assetUrl,
            meta_data: {
              name: `image-${assetId}.png`,
            },
          },
        };

        formHook.setValue(PromptBoxSchemaKeys.FILES, [
          ...currentFiles,
          newFile,
        ]);
      } catch {
        /* empty */
      }
    },
    [formHook, stopDragging]
  );

  return {
    handleDragOver,
    handleDrop,
    isDraggingOver: isDraggingImage,
  };
};
