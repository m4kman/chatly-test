import type { FC } from 'react';

import type { ModelSelectionWrapperProps } from './model-selection.types';
import { ModelSelectionBottomSheet } from './model-selection-bottom-sheet';
import { ModelSelectionDropdown } from './model-selection-dropdown';
import { useModelSelection } from './use-model-selection';

export const ModelSelection: FC<ModelSelectionWrapperProps> = ({
  isOpen,
  setIsOpen,
  variant,
  valueChangeHandler,
  activeModel,
  isTopBar,
}) => {
  const { isBelowTablet, modelItemClickHandler } = useModelSelection({
    valueChangeHandler,
    setIsOpen,
  });

  return (
    <>
      <ModelSelectionDropdown
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        modelItemClickHandler={modelItemClickHandler}
        activeModel={activeModel}
        variant={variant}
        isTopBar={isTopBar}
      />

      <ModelSelectionBottomSheet
        isOpen={isBelowTablet && isOpen}
        setIsOpen={setIsOpen}
        modelItemClickHandler={modelItemClickHandler}
        activeModel={activeModel}
      />
    </>
  );
};
