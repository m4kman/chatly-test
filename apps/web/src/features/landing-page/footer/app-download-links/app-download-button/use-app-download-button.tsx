import { AppStoreIcon } from '@repo/icons/platforms/app-store';
import { PlayStoreIcon } from '@repo/icons/platforms/play-store';
import { MobileAppVariant } from '@repo/types/mobile-app';
import { typedObjectEntries } from '@repo/utils/object';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useMemo } from 'react';

interface UseAppDownloadButtonParams {
  variant: MobileAppVariant;
  iosLink: string;
  androidLink: string;
}
export const useAppDownloadButton = ({
  variant,
  iosLink,
  androidLink,
}: UseAppDownloadButtonParams) => {
  const utmParams = extractUtmParamsFromCookies();

  const filteredUtmParams = Object.fromEntries(
    typedObjectEntries(utmParams).filter(
      (entry): entry is [string, string] => entry[1] !== undefined
    )
  );

  const isAndroid = variant === MobileAppVariant.ANDROID;

  const onButtonClick = () => {
    const link = isAndroid ? `${androidLink}` : `${iosLink}`;

    const newUrl = new URL(link);

    const urlSearchParams = new URLSearchParams(filteredUtmParams);

    urlSearchParams.forEach((value, key) => {
      newUrl.searchParams.set(key, value);
    });

    const mobileLinkWithUtmParams = newUrl.toString();

    window.open(mobileLinkWithUtmParams, '_blank');
  };

  const icon = isAndroid ? (
    <PlayStoreIcon className="h-auto w-5" />
  ) : (
    <AppStoreIcon className="h-auto w-5 text-primary" />
  );

  const title = useMemo(() => {
    return isAndroid ? 'Google Play' : 'App Store';
  }, [isAndroid]);

  const description = useMemo(() => {
    return isAndroid ? 'Get it on' : 'Download on';
  }, [isAndroid]);

  const shouldShowButton = useMemo(() => {
    return isAndroid ? !!androidLink : !!iosLink;
  }, [isAndroid, androidLink, iosLink]);

  return {
    onButtonClick,
    icon,
    title,
    description,
    shouldShowButton,
  };
};
