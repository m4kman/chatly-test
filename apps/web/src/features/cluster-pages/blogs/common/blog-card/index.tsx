import type { FC } from 'react';
import type { BlogCardVariantProps } from './blog-card.utils';
import type { Blog } from '@/types/strapi/blogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { cn } from '@repo/ui/cn';

import Image from 'next/image';

import Link from 'next/link';
import {
  cardContentVariants,
  cardImageContainerVariants,
  cardImageVariants,
  cardVariants,
  supportCardContentVariants,
} from './blog-card.utils';

interface BlogCardProps extends Blog {
  className?: string;
  isRelatedBlog?: boolean;
  isSupportBlog?: boolean;
  variant?: BlogCardVariantProps['variant'];
}

export const BlogCard: FC<BlogCardProps> = ({
  title,
  createdAt,
  thumbnail,
  className,
  authorImage,
  authorName,
  slug,
  isRelatedBlog = false,
  isNews,
  isSupportBlog = false,
  variant = 'default',
}) => {
  return (
    <Link
      href={
        isNews
          ? `${ABSOLUTE_ROUTES.NEWS}/${slug}`
          : `${ABSOLUTE_ROUTES.BLOG}/${slug}`
      }
      className={cn(cardVariants({ variant }), className)}
    >
      <div
        className={cn(cardImageContainerVariants({ variant }), {
          'h-[216px]': isRelatedBlog,
          'h-[250px]': isSupportBlog,
        })}
      >
        <Image
          fill
          src={thumbnail?.url}
          alt={title}
          className={cn(cardImageVariants({ variant }))}
        />
      </div>
      <div
        className={cn(
          cardContentVariants({ variant }),
          isRelatedBlog && 'gap-6 p-4'
        )}
      >
        <h3 className="line-clamp-2 text-body-md">{title}</h3>
        {!isRelatedBlog ? (
          <p className={cn(supportCardContentVariants({ variant }))}>
            {new Date(createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <div className="relative size-6 shrink-0 overflow-hidden rounded-full">
              <Image
                fill
                src={authorImage.url}
                alt={authorName}
                className="object-cover"
              />
            </div>
            <p className="text-body-sm">{authorName}</p>
          </div>
        )}
      </div>
    </Link>
  );
};
