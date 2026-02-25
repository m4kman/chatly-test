import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import type { DocumentFormat } from '@/constants/docs';

interface PageFormat {
  label: string;
  value: string;
}

export interface FileTypeOption {
  label: string;
  value: DocumentFormat;
  Icon: FC<PropsWithClassName>;
}

export interface ExportOptions {
  fileType: FileTypeOption;
  pageFormat: PageFormat;
}
