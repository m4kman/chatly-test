import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { FileTextIcon } from '@repo/icons/file-text';
import { ImageIcon } from '@repo/icons/image-icon';
import { MessageCircleIcon } from '@repo/icons/message-circle';
import { PlayCircleIcon } from '@repo/icons/play-circle';

export const TOPUP_FEATURE_ICONS: Record<string, FC<PropsWithClassName>> = {
  chat: MessageCircleIcon,
  docs: FileTextIcon,
  image: ImageIcon,
  video: PlayCircleIcon,
} as const;

export const VARIANT_STYLES = {
  blue: 'overflow-clip bg-[linear-gradient(207deg,rgba(176,213,254,0.267)_69%,rgba(0,123,255,0.064)_100%)]',
  pink: 'overflow-clip bg-[linear-gradient(207deg,rgba(252,177,236,0.267)_69%,rgba(200,0,255,0.64)_100%)]',
  default: 'border border-secondary bg-surface-secondary',
} as const;
