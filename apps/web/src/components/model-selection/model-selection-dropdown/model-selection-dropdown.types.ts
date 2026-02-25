import type { ModelSelectionProps } from '../model-selection.types';

export type ModelSelectionDropdownProps = Pick<
  ModelSelectionProps,
  'isOpen' | 'setIsOpen' | 'modelItemClickHandler' | 'activeModel' | 'variant'
> & {
  isTopBar?: boolean;
};
