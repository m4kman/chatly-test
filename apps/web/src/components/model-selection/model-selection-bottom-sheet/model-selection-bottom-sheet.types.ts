import type { ModelSelectionProps } from '../model-selection.types';

export type ModelSelectionBottomSheetProps = Pick<
  ModelSelectionProps,
  'isOpen' | 'setIsOpen' | 'modelItemClickHandler' | 'activeModel'
>;
