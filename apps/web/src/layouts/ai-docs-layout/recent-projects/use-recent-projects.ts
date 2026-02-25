import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';

import WheelGesturesPlugin from 'embla-carousel-wheel-gestures';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useCarousel } from '@/hooks/use-carousel';
import { useGetChats } from '@/hooks/use-chat-history';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

export const useRecentProjects = () => {
  const { chatHistory, isDuplicating } = useChatHistoryContext();
  const { isLoading } = useGetChats({});

  const router = useRouter();

  const { emblaRef, canScrollPrev, canScrollNext, scrollPrev, scrollNext } =
    useCarousel(
      {
        loop: false,
        align: 'start',
        direction: 'ltr',
        slidesToScroll: 3,
        containScroll: 'trimSnaps',
      },
      [WheelGesturesPlugin()]
    );

  const recentProjects = useMemo(() => {
    return chatHistory
      .filter(
        (chat) =>
          FEATURE_ID_TO_FEATURE_LIST[chat.feature_id] === FeatureList.AI_DOCS
      )
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned))
      .slice(0, 20);
  }, [chatHistory]);

  const handleViewAll = () => {
    const searchParams = new URLSearchParams();
    searchParams.set(SEARCH_PARAM_KEYS.FEATURE, FeatureList.AI_DOCS);
    router.push(`${ABSOLUTE_ROUTES.HISTORY_PAGE}?${searchParams.toString()}`);
  };

  return {
    recentProjects,
    isDuplicating,
    isLoading,
    emblaRef,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
    handleViewAll,
  };
};
