import type { ModelSelectionProps } from '../../model-selection.types';

export enum ModelSelectionItemPosition {
  DROPDOWN = 'dropdown',
  BOTTOM_SHEET = 'bottomSheet',
}

export interface ImageGenModelSelectionItemsListProps extends Pick<
  ModelSelectionProps,
  'modelItemClickHandler' | 'activeModel'
> {
  searchText: string;
  position: ModelSelectionItemPosition;
}
