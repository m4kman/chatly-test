import type { ModelSelectionProps } from '../../model-selection.types';

export interface ModelSelectionDropdownContentProps extends Pick<
  ModelSelectionProps,
  'modelItemClickHandler' | 'activeModel'
> {
  isOpen: boolean;
}
