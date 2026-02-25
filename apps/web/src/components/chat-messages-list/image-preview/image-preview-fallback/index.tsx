import type { FC } from 'react';

import { ImagePreviewError } from './image-preview-error';
import { ImagePreviewLoader } from './image-preview-loader';

interface ImagePreviewFallbackProps {
  loading: boolean;
  error: boolean;
  placeholder?: string;
}
export const ImagePreviewFallback: FC<ImagePreviewFallbackProps> = ({
  loading,
  error,
  placeholder,
}) => {
  if (loading) return <ImagePreviewLoader placeholder={placeholder} />;
  if (error) return <ImagePreviewError />;
  return null;
};
