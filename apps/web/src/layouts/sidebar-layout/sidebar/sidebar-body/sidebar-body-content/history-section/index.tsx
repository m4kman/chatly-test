import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { DropdownIcon } from '@repo/icons/dropdown-icon';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';
import { AnimatePresence, motion } from 'motion/react';
import { SidebarMenuItem } from '@/components/sidebar';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

import { HistoryItem } from './history-item';
import { HistorySectionFilter } from './history-section-filter';
import { useHistorySection } from './use-history-section';

export const HistorySection: FC = () => {
  const {
    filteredChatHistory,
    displayedChats,
    isSidebarClosed,
    user,
    selectedFeature,
    setSelectedFeature,
    router,
    historyFilterOpen,
    setHistoryFilterOpen,
    isClient,
    isLoading,
    data,
    seenChatIds,
    initialLoadDone,
  } = useHistorySection();

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  if (isSidebarClosed || !isClient || !user) {
    return null;
  }

  return (
    <SidebarMenuItem className="flex w-full cursor-default flex-col pt-1">
      <Accordion type="single" collapsible defaultValue="all-chats">
        <AccordionItem
          value="all-chats"
          className="m-0 w-full bg-transparent p-0"
        >
          <AccordionTrigger
            className={cn(
              'group/accordion-trigger w-full rounded-xl p-1 pl-2 hover:bg-fill-variant-hover',
              {
                'bg-fill-variant-hover': historyFilterOpen,
              }
            )}
            asChild
          >
            <div className="flex w-full cursor-pointer flex-row items-center justify-between gap-2">
              <div className="flex flex-row items-center gap-1.5">
                <p className="line-clamp-1 text-label-md font-medium text-tertiary">
                  Recents
                </p>
                <AccordionTriggerIcon className="hidden size-4 shrink-0 text-tertiary transition-transform duration-200 group-hover/accordion-trigger:block group-data-[state=open]/accordion-trigger:rotate-180">
                  <DropdownIcon />
                </AccordionTriggerIcon>
              </div>
              <HistorySectionFilter
                selectedFeature={selectedFeature}
                setSelectedFeature={setSelectedFeature}
                count={data?.counts}
                setHistoryFilterOpen={setHistoryFilterOpen}
                historyFilterOpen={historyFilterOpen}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-0.5 pt-0.5">
            <AnimatePresence initial={false} mode="popLayout">
              {!isLoading &&
                displayedChats?.map((chat) => {
                  const isNew =
                    initialLoadDone && !seenChatIds.includes(chat.chat_id);

                  return (
                    <motion.div
                      key={chat.chat_id}
                      layout
                      initial={isNew ? { opacity: 0, height: 0 } : false}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        layout: {
                          type: 'spring',
                          stiffness: 500,
                          damping: 35,
                        },
                        opacity: { duration: 0.2, delay: 0.1 },
                        height: { duration: 0.25 },
                      }}
                    >
                      <HistoryItem chat={chat} />
                    </motion.div>
                  );
                })}
            </AnimatePresence>
            {!!filteredChatHistory && filteredChatHistory.length > 20 && (
              <button
                type="button"
                className="flex cursor-pointer items-center justify-between rounded-xl px-2 py-1.5 text-label-md font-medium text-tertiary transition-colors duration-200 ease-linear hover:text-primary"
                onClick={() => router.push(ABSOLUTE_ROUTES.HISTORY_PAGE)}
              >
                Show more
              </button>
            )}
            {!isLoading && filteredChatHistory?.length === 0 && (
              <div
                className={cn(
                  'flex h-[calc(100dvh-300px)] w-full items-center justify-center rounded-xl px-2 py-1.5 text-label-md font-medium text-tertiary',
                  {
                    'h-[calc(100dvh-450px)]': !isSubscriptionActive,
                  }
                )}
              >
                No chats found
              </div>
            )}
            {isLoading &&
              !filteredChatHistory &&
              Array.from({ length: 15 }).map((_, index) => (
                <div
                  // eslint-disable-next-line react/no-array-index-key
                  key={index}
                  className="w-full bg-transparent p-2"
                >
                  <Skeleton className="h-5 w-full rounded-xl bg-surface" />
                </div>
              ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </SidebarMenuItem>
  );
};
