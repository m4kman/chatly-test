import type { Blog } from '@/types/strapi/blogs';

import { useMemo, useState } from 'react';
import { BLOG_BY_TOPIC_DEFAULT_CATEGORY } from '@/constants/blogs/blogs-home-page';
import { useBlogsData } from '@/hooks/use-blogs-data';

import { LoadMoreButtonState } from './blogs-by-topic.types';

const COLLAPSED_BLOGS_COUNT = 6;

interface UseBlogsByTopicProps {
  blogs: Blog[];
  totalBlogsCount: number;
  blogCategories: string[];
  isNewsPage: boolean;
  showLessButtonText: string;
  showMoreButtonText: string;
}

export const useBlogsByTopic = ({
  blogs,
  blogCategories,
  totalBlogsCount,
  isNewsPage,
  showLessButtonText,
  showMoreButtonText,
}: UseBlogsByTopicProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    BLOG_BY_TOPIC_DEFAULT_CATEGORY
  );
  const [isExpanded, setIsExpanded] = useState(true);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setIsExpanded(true);
  };

  const {
    data: blogsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
  } = useBlogsData({
    isNewsPage,
    selectedCategory,
    blogs,
    totalBlogsCount,
  });

  const totalLoaded = blogsData?.length ?? 0;
  const canCollapse = totalLoaded > COLLAPSED_BLOGS_COUNT;

  const buttonState = useMemo(() => {
    if (hasNextPage) return LoadMoreButtonState.SHOW_MORE;
    if (canCollapse)
      return isExpanded
        ? LoadMoreButtonState.SHOW_LESS
        : LoadMoreButtonState.SHOW_MORE;
    return null;
  }, [hasNextPage, canCollapse, isExpanded]);

  const buttonText = useMemo(() => {
    if (buttonState === LoadMoreButtonState.SHOW_LESS)
      return showLessButtonText;
    return showMoreButtonText;
  }, [buttonState, showMoreButtonText, showLessButtonText]);

  const handleButtonClick = () => {
    if (hasNextPage) {
      fetchNextPage();
    } else {
      setIsExpanded((prev) => !prev);
    }
  };

  return {
    categories: ['All', ...blogCategories],
    selectedCategory,
    handleCategoryChange,
    blogs: isExpanded ? blogsData : blogsData?.slice(0, COLLAPSED_BLOGS_COUNT),
    buttonState,
    handleButtonClick,
    isFetching: isPending || isFetchingNextPage,
    buttonText,
  };
};
