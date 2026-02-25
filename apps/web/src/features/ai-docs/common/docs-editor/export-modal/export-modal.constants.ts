import type { FileTypeOption } from './export-modal.type';
import { DocumentIcon } from '@repo/icons/document-icon';

import { GlobeIcon } from '@repo/icons/globe-icon';

import { DocumentFormat } from '@/constants/docs';

export const FILE_TYPES: FileTypeOption[] = [
  {
    label: 'PDF Standard',
    value: DocumentFormat.PDF,
    Icon: DocumentIcon,
  },
  {
    label: 'HTML Standard',
    value: DocumentFormat.HTML,
    Icon: GlobeIcon,
  },
];
