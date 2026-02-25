import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import Image from 'next/image';

import Link from 'next/link';

export const FeaturedBlog: FC<Blog> = ({
  title,
  description,
  thumbnail,
  slug,
  isNews,
}) => {
  return (
    <Link
      className="flex max-w-[1497px] flex-col items-center justify-start gap-4 rounded-2xl border-primary bg-fill-brand-secondary p-4 transition-shadow duration-300 hover:shadow-[0_5px_10px_0_rgba(0,0,0,0.06)] tablet:flex-row tablet:gap-8 tablet:p-8 laptop:gap-12 desktop:gap-16 desktop:p-12"
      href={
        isNews
          ? `${ABSOLUTE_ROUTES.NEWS}/${slug}`
          : `${ABSOLUTE_ROUTES.BLOG}/${slug}`
      }
    >
      <div className="relative h-[208px] w-full shrink-0 tablet:h-[198px] tablet:w-[296px] laptop:h-[220px] laptop:w-[330px] desktop:h-[338px] desktop:w-[507px]">
        <Image
          fill
          src={thumbnail.url}
          alt={title}
          className="rounded-xl object-cover"
        />
      </div>
      <div className="flex flex-col items-start justify-start gap-3">
        <h2 className="text-heading-xs font-semibold tablet:text-heading-sm laptop:text-heading-lg desktop:text-heading-2xl">
          {title}
        </h2>
        <p className="text-body-sm text-secondary laptop:text-body-md desktop:text-body-lg">
          {description}
        </p>
      </div>
    </Link>
  );
};
