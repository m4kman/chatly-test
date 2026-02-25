import { ImageDragProvider } from '@/contexts/image-drag-context';
import { ImageFullViewModalProvider } from '@/contexts/image-full-view-modal-context';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';

import { FullViewModal } from '../full-view-modal';
import { ImageArtifact } from '../image-artifact';
import { ImageChatView } from '../image-chat-view';

export const ImageEditor = () => {
  const { chatId } = useImageGenContext();

  return (
    <ImageFullViewModalProvider id={chatId}>
      <div className="flex size-full justify-center">
        <ImageDragProvider>
          <ImageChatView />
          <ImageArtifact />
        </ImageDragProvider>
        <FullViewModal />
      </div>
    </ImageFullViewModalProvider>
  );
};
