import type { Blog } from '@/types/strapi/blogs';

/**
 * Get blogs by category
 * @param blogs - The blogs to filter by category
 * @param category - The category to filter by
 * @returns The blogs that match the category
 */
export const getBlogsByCategory = (blogs: Blog[], category: string): Blog[] => {
  return blogs.filter((blog) => blog.category === category);
};

/**
 * Get the featured blog
 * @param blogs - The blogs to filter by isFeatured
 * @returns The featured blog
 */
export const getFeaturedBlog = (blogs: Blog[]): Blog => {
  return blogs.find((blog) => blog.isFeatured) ?? blogs[0];
};

/**
 * Get the unique categories of the blogs
 * @param blogs - The blogs to get the unique categories from
 * @returns The unique categories of the blogs
 */
export const getBlogsUniqueCategories = (blogs: Blog[]): string[] => {
  return Array.from(new Set(blogs.map((blog) => blog.category)));
};
