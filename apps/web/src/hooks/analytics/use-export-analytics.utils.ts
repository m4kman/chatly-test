import type { UserMessage as UserMessageDocs } from '@/types/ai-docs';

import type { UserMessage as UserMessageChat } from '@/types/chat';
import { getFileTypeLabel } from '@repo/utils/file';

export const getUploadFileTypesFromUserMessage = (
  userMessage: UserMessageDocs | UserMessageChat
) => {
  const uploadFileTypes = userMessage.content
    .filter((c) => ['file', 'image_url'].includes(c.type))
    .map((c) => ('mimetype' in c ? getFileTypeLabel(c.mimetype) : undefined))
    .filter((c): c is string => !!c);

  return uploadFileTypes;
};

export const getUploadFileTypesFromImageUrls = (imageUrls: string[]) => {
  const uploadFileTypes = imageUrls.map((url) => getFileTypeLabel(url));

  return uploadFileTypes;
};
