'use client';

import type { FC } from 'react';
import { ArrowRightBendDownIcon } from '@repo/icons/arrow-right-bend-down';
import { Button } from '@repo/ui/button';

import { useChatContext } from '@/contexts/chat-context';

interface SearchSuggestionProps {
  search: string;
}

export const SearchSuggestion: FC<SearchSuggestionProps> = ({ search }) => {
  const { sendMessage } = useChatContext();

  return (
    <Button
      type="button"
      variant="ghost"
      className="-ml-2 flex cursor-pointer justify-start gap-2 py-3 hover:rounded-xl hover:bg-fill-secondary-hover"
      onClick={() => sendMessage(search)}
    >
      <ArrowRightBendDownIcon className="size-4 shrink-0 text-primary" />
      <p className="text-body-xs text-primary">{search}</p>
    </Button>
  );
};
