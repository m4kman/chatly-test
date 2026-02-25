import { htmlToImage } from '@repo/utils/html-to-image';
import { useMutation } from '@tanstack/react-query';

import { updateChatThumbnail } from '@/services/chat';

export const useUpdateChatThumbnailMutation = () => {
  const updateChatThumbnailMutation = useMutation({
    mutationFn: async ({
      chatId,
      thumbnail,
    }: {
      chatId: string;
      thumbnail: HTMLElement;
    }) => {
      const image = await htmlToImage(thumbnail);

      return updateChatThumbnail({
        chatId,
        thumbnail: image,
      });
    },
  });

  return {
    updateChatThumbnailMutation,
  };
};
