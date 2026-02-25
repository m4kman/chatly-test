import type { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { useParseDomain } from '@/hooks/use-parse-domain';
import { getCitationFavicon } from '@/utils/chat';

interface ImagePreviewTitleProps {
  siteUrl: string;
  title: string;
  messageId: string;
}

export const ImagePreviewTitle: FC<ImagePreviewTitleProps> = ({
  siteUrl,
  title,
  messageId,
}) => {
  const domain = useParseDomain(siteUrl);

  return (
    <Link
      href={siteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group absolute right-auto bottom-4 left-auto z-100 mx-4 flex size-fit flex-col items-start justify-start gap-2 rounded-xl bg-[#171717]/50 p-4 text-label-lg text-inverse-fixed backdrop-blur-sm tablet:mx-0 desktop-sm:top-8 desktop-sm:bottom-0 desktop-sm:items-center desktop-sm:justify-center"
    >
      <div className="flex items-center justify-center gap-1 desktop-sm:justify-start">
        <Image
          src={getCitationFavicon(siteUrl ?? '')}
          alt="favicon"
          width={14}
          height={14}
          className="size-3.5 rounded-full border-[0.75px] border-primary"
        />
        <p className="text-label-sm text-secondary capitalize group-hover:text-tertiary tablet:text-label-md">
          {domain}
        </p>
      </div>
      <p className="text-white group-hover:text-secondary">
        {title ?? messageId}
      </p>
    </Link>
  );
};
