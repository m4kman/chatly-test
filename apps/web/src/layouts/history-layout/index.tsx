'use client';

import type { FC } from 'react';

import { Separator } from '@repo/ui/separator';
import { Fragment } from 'react';

import { HistoryChatItem } from './history-chat-item';
import { HistoryEmptyState } from './history-empty-state';
import { HistoryHeader } from './history-header';
import { HistoryItemsLoading } from './history-items-loading';
import { HistorySearchBar } from './history-search-bar';
import { HistorySelectToolbar } from './history-select-toolbar';
import { useHistoryLayout } from './use-history-layout';

const HistoryLayout: FC = () => {
  const {
    filteredChatHistory,
    searchQuery,
    setSearchQuery,
    areChatsLoading,
    inSelectMode,
    setInSelectMode,
    selectedFeature,
    setSelectedFeature,
    counts,
    selectedIds,
    toggleId,
    selectAll,
    clearAll,
    isEmpty,
    checkedState,
  } = useHistoryLayout();

  const renderContent = () => {
    if (areChatsLoading) return <HistoryItemsLoading />;

    if (isEmpty) return <HistoryEmptyState searchQuery={searchQuery} />;

    return (
      <div className="scrollbar-minimal flex-1 overflow-y-auto pt-2">
        {filteredChatHistory.map((chat) => (
          <Fragment key={chat.chat_id}>
            <HistoryChatItem
              key={chat.chat_id}
              chat={chat}
              inSelectMode={inSelectMode}
              isSelected={() => selectedIds.includes(chat.chat_id)}
              toggleId={toggleId}
            />
            <Separator
              className="my-1 bg-fill last:hidden"
              orientation="horizontal"
            />
          </Fragment>
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto flex h-full max-w-[800px] flex-col p-2 tablet:py-6 laptop:px-0">
      <HistoryHeader />

      <div className="flex min-h-0 flex-1 flex-col gap-2">
        <HistorySearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedFeature={selectedFeature}
          setSelectedFeature={setSelectedFeature}
          counts={counts}
        />

        <HistorySelectToolbar
          inSelectMode={inSelectMode}
          chatLength={filteredChatHistory.length}
          setInSelectMode={setInSelectMode}
          selectedIds={selectedIds}
          onSelectAll={selectAll}
          onClearAll={clearAll}
          areChatsLoading={areChatsLoading}
          checkedState={checkedState}
        />

        {renderContent()}
      </div>
    </div>
  );
};

export default HistoryLayout;
