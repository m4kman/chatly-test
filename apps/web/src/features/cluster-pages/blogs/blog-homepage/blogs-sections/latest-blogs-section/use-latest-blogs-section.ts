import type { Blog } from '@/types/strapi/blogs';

import { useState } from 'react';

export const useLatestBlogsSection = (blogs: Blog[]) => {
  const [shouldShowAllBlogs, setShouldShowAllBlogs] = useState(false);
  const sortedBlogs = blogs.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleShowAllBlogs = () => {
    setShouldShowAllBlogs((prev) => !prev);
  };

  return {
    latestBlogs: shouldShowAllBlogs ? sortedBlogs : sortedBlogs.slice(0, 3),
    shouldShowAllBlogs,
    handleShowAllBlogs,
    shouldShowButton: sortedBlogs.length > 3,
  };
};
