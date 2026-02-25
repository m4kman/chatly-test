import type { ModelSelectionProps } from '../../model-selection.types';

export type ModelSelectionDropdownTriggerProps = Pick<
  ModelSelectionProps,
  'variant' | 'activeModel'
> & {
  isTopBar?: boolean;
};
