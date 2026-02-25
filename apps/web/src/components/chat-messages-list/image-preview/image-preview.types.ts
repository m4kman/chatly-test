import type { PropsWithClassName } from '@repo/types/common';
import type { MouseEventHandler } from 'react';
import type {
  DownloadFunction,
  ErrorMessage,
} from 'react-use-downloader/dist/types';

export interface ImagePreviewProps extends PropsWithClassName {
  type: 'user_image' | 'system_image';
  messageId: string;
  title?: string;
  src?: string;
  isSourcePanel?: boolean;
  isDownload?: boolean;
  placeholder?: string;
}

export interface ImageDimensions {
  width: number | null;
  height: number | null;
  aspectRatio: string | null;
  isPortrait: boolean;
  isLandscape: boolean;
}

export interface ImagePreviewReturn extends ImageDimensions {
  download: DownloadFunction;
  isInProgress: boolean;
  error: ErrorMessage;
  handleImageDownload: MouseEventHandler<HTMLButtonElement>;
  isLandingPageChat: boolean;
  isImageLoading: boolean;
  isImageError: boolean;
  showImageFallback: boolean;
}

export type UseImagePreviewParams = Omit<ImagePreviewProps, 'type'>;
