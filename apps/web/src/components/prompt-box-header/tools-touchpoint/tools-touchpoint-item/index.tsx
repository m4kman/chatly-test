'use client';

import type { ToolsTouchpoint } from '@repo/types/remote-config';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { cn } from '@repo/ui/cn';
import { Tooltip, TooltipContent, TooltipTrigger } from '@repo/ui/tooltip';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Spinner } from '@/components/spinner';
import { ToolsTouchpointTooltip } from '../tools-touchpoint-tooltip';

interface ToolsTouchpointItemProps {
  item: ToolsTouchpoint;
  isProItem: boolean;
  isGenerateImagineHashPending: boolean;
  onClick: () => void;
}

export const ToolsTouchpointItem: FC<ToolsTouchpointItemProps> = ({
  item,
  isProItem,
  isGenerateImagineHashPending,
  onClick,
}) => {
  const pathname = usePathname();

  return (
    <Tooltip delayDuration={2000}>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          className={cn(
            'group relative flex w-[100px] cursor-pointer flex-col items-center gap-1',
            { 'w-[120px]': pathname === ABSOLUTE_ROUTES.IMAGE }
          )}
        >
          {isProItem && (
            <div
              className={
                'absolute -top-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-md bg-fill-brand-secondary px-1.5'
              }
            >
              <span className="text-label-sm font-medium text-brand">Pro</span>
            </div>
          )}
          <div
            className={cn(
              'relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-primary p-3 transition-[colors,transform] duration-200 group-hover:scale-110',
              {
                'group-hover:border-[#D4BBFF26]': item.isImagine,
              }
            )}
          >
            <div
              className={cn(
                'absolute inset-0 bg-linear-[278deg,rgb(var(--bg-fill-brand))_0%,rgb(var(--bg-fill-brand-active))_100%] opacity-0 blur-3xl transition-opacity duration-200 group-hover:opacity-100',
                {
                  'bg-linear-[278deg,#8A3FFC4D_0%,#491D8B4D_100%]':
                    item.isImagine,
                }
              )}
            />
            <div className="relative z-10">
              {item.isSvg ? (
                <div
                  className="[&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:stroke-[1.5px] [&>svg]:text-primary"
                  // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
                  dangerouslySetInnerHTML={{ __html: item.icon }}
                />
              ) : (
                <Image
                  src={getCDNUrl(item.icon)}
                  alt={item.title}
                  width={20}
                  height={20}
                  className="shrink-0"
                />
              )}
            </div>
          </div>
          <p className="relative flex items-center gap-1 text-label-sm font-medium text-primary transition-all duration-200 group-hover:opacity-100">
            {item.title}
            {item.isImagine && (
              <>
                {isGenerateImagineHashPending ? (
                  <Spinner />
                ) : (
                  <ArrowUpRightIcon className="absolute -right-4 hidden size-4 stroke-[1.5px] group-hover:block" />
                )}
              </>
            )}
          </p>
        </button>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        sideOffset={8}
        className="w-[320px] rounded-xl border border-primary bg-surface-variant p-3 text-primary shadow-md"
      >
        <ToolsTouchpointTooltip
          title={item.title}
          subTitle={item.subTitle}
          icon={item.icon}
          isSvg={item.isSvg}
          isImagine={item.isImagine}
        />
      </TooltipContent>
    </Tooltip>
  );
};
