import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { useParseDomain } from '@/hooks/use-parse-domain';
import { getCitationFavicon } from '@/utils/chat';

interface CitationDetailsProps {
  title: string;
  url: string;
  description: string;
}
export const CitationDetails: FC<CitationDetailsProps> = ({
  title,
  url,
  description,
}) => {
  const domain = useParseDomain(url);

  return (
    <Link
      target="_blank"
      href={url}
      className="flex cursor-pointer flex-col gap-2 rounded-xl p-3 hover:bg-surface"
    >
      <div className="flex flex-col gap-1">
        <h4 className="text-body-sm font-medium text-primary">{title}</h4>
        <p className="text-body-xs text-primary">{description}</p>
      </div>
      <div className="flex w-fit items-center gap-1 rounded-full border border-primary py-0.5 pr-1.5 pl-1">
        <Image
          className="rounded-full border-[0.75px] border-primary"
          src={getCitationFavicon(url)}
          alt={title}
          width={14}
          height={14}
        />
        <p className="text-label-xs text-secondary capitalize">{domain}</p>
      </div>
    </Link>
  );
};
