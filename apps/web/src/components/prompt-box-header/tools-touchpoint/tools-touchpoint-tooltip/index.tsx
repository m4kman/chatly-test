import type { FC } from 'react';
import { ImagineLogoWithText } from '@repo/icons/imagine-logo-with-text';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

interface ToolsTouchpointTooltipProps {
  title: string;
  subTitle: string;
  icon: string;
  isSvg: boolean;
  isImagine: boolean;
}

export const ToolsTouchpointTooltip: FC<ToolsTouchpointTooltipProps> = ({
  title,
  subTitle,
  icon,
  isSvg,
  isImagine,
}) => {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        {isSvg ? (
          <div
            className={cn('[&>svg]:size-4 [&>svg]:text-brand', {
              '[&>svg]:text-[#7C3AED]': isImagine,
            })}
            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
            dangerouslySetInnerHTML={{ __html: icon }}
          />
        ) : (
          <Image
            src={getCDNUrl(icon)}
            alt={title}
            width={16}
            height={16}
            className="size-5"
          />
        )}
        <p className="text-label-md font-medium text-primary">{title}</p>
      </div>
      {subTitle && (
        <p className="text-label-md font-normal text-tertiary">{subTitle}</p>
      )}
      {isImagine && (
        <div className="flex w-full items-center justify-end gap-1">
          <span className="text-label-xs text-tertiary">Powered by</span>
          <ImagineLogoWithText className="h-[11px] w-[76px]" />
        </div>
      )}
    </div>
  );
};
