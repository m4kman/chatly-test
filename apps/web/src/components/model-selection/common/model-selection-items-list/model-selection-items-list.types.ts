import type { ModelSelectionProps } from '../../model-selection.types';

export enum ModelSelectionItemPosition {
  DROPDOWN = 'dropdown',
  BOTTOM_SHEET = 'bottomSheet',
}

export interface ModelSelectionItemsListProps extends Pick<
  ModelSelectionProps,
  'modelItemClickHandler' | 'activeModel'
> {
  searchText: string;
  position: ModelSelectionItemPosition;
}
