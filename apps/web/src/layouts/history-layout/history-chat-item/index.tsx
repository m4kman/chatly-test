'use client';

import type { FC } from 'react';
import type { Chat } from '@/types/chat-history';

import { Checkbox } from '@repo/ui/checkbox';
import { formatRelativeDate } from '@repo/utils/date';
import { useRouter } from 'next/navigation';
import { FEATURE_ROUTES } from '@/constants/sidebar';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

import { HistoryChatItemDropdown } from './history-chat-item-dropdown';

interface HistoryItemProps {
  chat: Chat;
  inSelectMode: boolean;
  isSelected: (id: string) => boolean;
  toggleId: (id: string) => void;
}

export const HistoryChatItem: FC<HistoryItemProps> = ({
  chat,
  inSelectMode,
  isSelected,
  toggleId,
}) => {
  const router = useRouter();

  const onRowClick = () => {
    if (inSelectMode) {
      toggleId(chat.chat_id);
      return;
    }

    router.push(
      `${FEATURE_ROUTES[FEATURE_ID_TO_FEATURE_LIST[chat.feature_id]]}/${chat.chat_id}`
    );
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      className="group flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-start hover:bg-fill"
      onClick={onRowClick}
    >
      <div className="flex-1">
        <h3 className="text-label-md text-primary">{chat.title}</h3>
        <p className="text-label-sm text-tertiary">
          {formatRelativeDate(chat.updated_at)}
        </p>
      </div>

      {inSelectMode ? (
        <Checkbox
          size="md"
          checked={isSelected(chat.chat_id)}
          onCheckedChange={() => toggleId(chat.chat_id)}
          onClick={(e) => e.stopPropagation()}
          className="mr-2"
        />
      ) : (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
        <div onClick={(e) => e.stopPropagation()}>
          <HistoryChatItemDropdown
            chatId={chat.chat_id}
            chatFeatureId={chat.feature_id}
            toggleId={toggleId}
          />
        </div>
      )}
    </div>
  );
};
