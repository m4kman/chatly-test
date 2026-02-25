import type { FC } from 'react';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { useCallback } from 'react';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useBlurhashStringToDataUrl } from '@/hooks/use-blurhash-string-to-data-url';

export const DocsTemplateItem: FC<DocsTemplate> = ({
  image,
  title,
  description,
  blurhash,
  html_body,
}) => {
  const blurHash = useBlurhashStringToDataUrl(blurhash);
  const { createRevisionHandler } = useDocsChatContext();

  const redirectToAiDocs = useCallback(async () => {
    await createRevisionHandler({ htmlBody: html_body, title });
  }, [createRevisionHandler, html_body, title]);

  return (
    <button
      type="button"
      className="group flex w-full cursor-pointer flex-col items-start gap-3"
      onClick={redirectToAiDocs}
    >
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg">
        <Image
          src={getCDNUrl(image)}
          alt={title}
          fill
          className="object-cover transition-all duration-300 group-hover:scale-105"
          {...(blurHash ? { placeholder: 'blur', blurDataURL: blurHash } : {})}
        />
      </div>
      <div className="flex flex-col items-start gap-1.5">
        <h3 className="line-clamp-2 text-body-sm font-semibold text-primary tablet:text-heading-xs">
          {title}
        </h3>
        {description && (
          <p className="line-clamp-2 text-start text-label-xs text-primary tablet:text-label-md">
            {description}
          </p>
        )}
      </div>
    </button>
  );
};
