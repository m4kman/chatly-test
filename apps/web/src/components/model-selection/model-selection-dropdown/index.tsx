import type { FC } from 'react';
import type { ModelSelectionDropdownProps } from './model-selection-dropdown.types';

import { DropdownMenu } from '@repo/ui/dropdown-menu';
import { ModelSelectionDropdownContent } from './model-selection-dropdown-content';
import { ModelSelectionDropdownTrigger } from './model-selection-dropdown-trigger';

export const ModelSelectionDropdown: FC<ModelSelectionDropdownProps> = ({
  isOpen,
  setIsOpen,
  modelItemClickHandler,
  activeModel,
  variant,
  isTopBar,
}) => {
  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <ModelSelectionDropdownTrigger
        activeModel={activeModel}
        variant={variant}
        isTopBar={isTopBar}
      />

      <ModelSelectionDropdownContent
        modelItemClickHandler={modelItemClickHandler}
        activeModel={activeModel}
        isOpen={isOpen}
      />
    </DropdownMenu>
  );
};
