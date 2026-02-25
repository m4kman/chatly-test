import type { ModelSelectionProps } from '../../model-selection.types';

export enum ModelSelectionItemPosition {
  DROPDOWN = 'dropdown',
  BOTTOM_SHEET = 'bottomSheet',
}

export interface ChatModelSelectionItemsListProps extends Pick<
  ModelSelectionProps,
  'modelItemClickHandler' | 'activeModel'
> {
  searchText: string;
  position: ModelSelectionItemPosition;
  selectedProvider: string | null;
}
