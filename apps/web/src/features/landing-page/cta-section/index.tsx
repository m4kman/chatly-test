import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

interface CTASectionProps {
  footerImg: string;
}

export const CTASection: FC<CTASectionProps> = ({ footerImg }) => {
  return (
    <div className="flex flex-col gap-11">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-center text-heading-md font-bold text-primary tablet:text-heading-lg laptop:text-heading-xl">
          <span className="block whitespace-nowrap">Join now</span>
          <span className="block whitespace-nowrap">
            Your ultimate AI Chat Hub
          </span>
        </h2>
        <p className="text-center text-body-sm text-wrap text-secondary tablet:text-body-md laptop:text-heading-xs">
          Streamline your workflow, starting now
        </p>
      </div>
      <div className="relative mx-auto h-[185px] max-h-[316px] w-[328px] max-w-[560px] tablet:h-[316px] tablet:w-[560px]">
        <div className="absolute inset-0 rounded-full bg-linear-to-t from-[#7F56FF] to-[#6633EC] opacity-20 blur-[100px]" />
        <Image
          src={getCDNUrl(footerImg)}
          alt="Web App"
          className="drop-shadow-[0px_10px_20px_rgba(0,0,0,0.08)]"
          fill
        />
      </div>
    </div>
  );
};
