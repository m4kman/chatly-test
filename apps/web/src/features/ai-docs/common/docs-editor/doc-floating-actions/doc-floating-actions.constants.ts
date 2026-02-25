import { CutIcon } from '@repo/icons/cut-icon';
import { ExtendIcon } from '@repo/icons/extend-icon';
import { FontSizeIcon } from '@repo/icons/font-size';

export const DOC_FLOATING_ACTIONS = [
  {
    label: 'Fix Grammar',
    prompt: 'Fix Grammar of this Text',
    icon: FontSizeIcon,
  },
  {
    label: 'Shorten',
    prompt: 'Shorten this text',
    icon: CutIcon,
  },
  {
    label: 'Extend',
    prompt: 'Extend this text',
    icon: ExtendIcon,
  },
];
