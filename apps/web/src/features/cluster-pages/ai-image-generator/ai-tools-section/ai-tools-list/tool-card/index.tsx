import type { FC } from 'react';
import type { AiToolCard } from '@/types/strapi/cluster-pages/cluster-page-components';
import Image from 'next/image';

import Link from 'next/link';

export const ToolCard: FC<AiToolCard> = ({
  title,
  subtitle,
  image,
  toolUrl,
}) => {
  return (
    <Link
      href={toolUrl}
      className="flex max-w-[672px] shrink-0 flex-col items-center justify-center gap-5 rounded-2xl border border-primary px-5 py-6 shadow-sm desktop-sm:max-w-[352px]"
    >
      <div className="relative h-[250px] w-full overflow-hidden rounded-xl">
        <Image
          src={image.url}
          alt={title}
          fill
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-col items-center gap-4 text-center">
        <h3 className="text-heading-xs font-semibold text-primary">{title}</h3>
        <p className="text-body-sm text-secondary">{subtitle}</p>
      </div>
    </Link>
  );
};
