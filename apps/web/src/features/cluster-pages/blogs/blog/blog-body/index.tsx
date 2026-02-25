'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';

import { Streamdown } from 'streamdown';
import { TableOfContents } from '@/components/table-of-contents';

import { BLOG_BODY_MARKDOWN_COMPONENTS } from './blog-body.constants';
import { useBlogBody } from './use-blog-body';

export const BlogBody: FC<Pick<Blog, 'body'>> = ({ body }) => {
  const { headings, handleHeadingClick, currentHeading } = useBlogBody(body);
  return (
    <div className="flex items-start justify-center gap-8 desktop:gap-20">
      <TableOfContents
        headings={headings}
        currentHeading={currentHeading ?? ''}
        handleHeadingClick={handleHeadingClick}
      />

      <div className="flex w-full max-w-[780px] flex-col items-start justify-center gap-4">
        <Streamdown components={BLOG_BODY_MARKDOWN_COMPONENTS}>
          {body}
        </Streamdown>
      </div>
    </div>
  );
};
