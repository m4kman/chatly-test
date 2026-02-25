import type { FC } from 'react';

import type { SuggestionItemProps } from './suggestion-item.types';
import { useSuggestionItem } from './use-suggestion-item';

export const SuggestionItem: FC<SuggestionItemProps> = ({
  initialPrompt,
  ...props
}) => {
  const { onClickHandler, afterInitialPrompt } = useSuggestionItem({
    initialPrompt,
    ...props,
  });

  return (
    <button
      onClick={onClickHandler}
      type="button"
      className="relative w-full justify-start overflow-hidden rounded-none bg-transparent p-3 text-start text-body-sm font-normal text-primary hover:rounded-xl hover:bg-fill-secondary-hover active:rounded-xl"
    >
      <p>
        <span className="text-tertiary">{initialPrompt}</span>{' '}
        {afterInitialPrompt}
      </p>
    </button>
  );
};
