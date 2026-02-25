import type { FC } from 'react';
import type { DocsTemplate } from '@/types/strapi/docs-template';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { memo } from 'react';
import { useBlurhashStringToDataUrl } from '@/hooks/use-blurhash-string-to-data-url';

interface TemplateCardProps {
  template: DocsTemplate;
}

export const TemplateCard: FC<TemplateCardProps> = memo(({ template }) => {
  const blurHash = useBlurhashStringToDataUrl(template.blurhash);

  return (
    <div className="group/template-card relative size-full overflow-hidden rounded-2xl">
      <Image
        src={getCDNUrl(template.image)}
        alt={template.title}
        fill
        className="cursor-pointer object-cover transition-transform duration-300 group-hover/template-card:scale-105"
        {...(blurHash && {
          placeholder: 'blur',
          blurDataURL: blurHash,
        })}
      />
      <div className="absolute right-0 bottom-0 left-0 hidden items-center justify-normal bg-linear-to-t from-black/80 to-transparent px-3 py-2 group-hover/template-card:flex">
        <p className="light text-body-lg font-semibold text-inverse">
          {template.title}
        </p>
      </div>
    </div>
  );
});

TemplateCard.displayName = 'TemplateCard';
