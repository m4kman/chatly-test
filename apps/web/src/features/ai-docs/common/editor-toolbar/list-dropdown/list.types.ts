import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';

export enum ListType {
  BULLET_LIST = 'bulletList',
  ORDERED_LIST = 'orderedList',
  TASK_LIST = 'taskList',
}

export interface ListTypeItem {
  value: ListType;
  itemNodeName: string;
  Icon: FC<PropsWithClassName>;
}
