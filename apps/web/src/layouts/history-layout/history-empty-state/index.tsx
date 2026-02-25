import { SearchIcon } from '@repo/icons/search';

export const HistoryEmptyState = ({ searchQuery }: { searchQuery: string }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2">
      <SearchIcon className="size-[18px] stroke-[1.5]!" />
      <p className="text-label-md text-primary">
        No {searchQuery ? `results found for "${searchQuery}"` : 'chats found'}
      </p>
    </div>
  );
};
