'use client';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Marquee from 'react-fast-marquee';

import { useIsLaptop } from '@/hooks/media-query';

import { useSidebar } from '../sidebar';

import { BannerContent } from './banner-content';
import { useBanner } from './use-banner';

export const Banner = () => {
  const {
    isBannerVisible,
    text,
    handleBannerButtonClick,
    tryNowLink,
    promotionText,
  } = useBanner();

  const { isSidebarOpen } = useSidebar();
  const isLaptop = useIsLaptop();

  if (!isBannerVisible) return null;

  return (
    <div
      className={cn(
        'fixed inset-x-0 top-0 z-50 flex h-[--global-banner-height-mobile] items-center justify-center overflow-hidden border-b border-primary-disabled bg-surface-brand p-2 whitespace-nowrap backdrop-blur-sm tablet:h-(--global-banner-height-tablet) tablet:p-3 desktop:h-(--global-banner-height) desktop:px-3 desktop:whitespace-normal dark:bg-[linear-gradient(93deg,#131416_70%,#141316_80%)]',
        {
          'desktop-sm:ml-(--sidebar-width)': isSidebarOpen,
          'desktop-sm:ml-(--sidebar-collapsed-width)': !isSidebarOpen,
        }
      )}
    >
      {isLaptop ? (
        <BannerContent
          text={text}
          tryNowLink={tryNowLink}
          promotionText={promotionText}
        />
      ) : (
        <Marquee direction="left" speed={50} className="block laptop:hidden!">
          <BannerContent
            text={text}
            tryNowLink={tryNowLink}
            promotionText={promotionText}
          />
        </Marquee>
      )}
      <Button
        variant="ghost"
        className="absolute right-0 z-10 mr-2 size-8 cursor-pointer bg-[#fbf9ff] p-2 desktop:z-0 dark:bg-[#141316] [&>svg]:size-[16px] [&>svg]:stroke-[1.5px]"
        onClick={handleBannerButtonClick}
      >
        <XIcon />
      </Button>
    </div>
  );
};
