import { AppStoreIcon } from '@repo/icons/platforms/app-store';
import { PlayStoreIcon } from '@repo/icons/platforms/play-store';
import { MobileAppVariant } from '@repo/types/mobile-app';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';

interface GetAppDownloadButtonParams {
  variant: MobileAppVariant;
  iosLink: string;
  androidLink: string;
}

export const getAppDownloadButton = ({
  variant,
  iosLink,
  androidLink,
}: GetAppDownloadButtonParams) => {
  const utmParams = extractUtmParamsFromCookies();

  const filteredUtmParams = Object.fromEntries(
    Object.entries(utmParams).filter(([, value]) => value !== undefined)
  ) as Record<string, string>;

  const isAndroid = variant === MobileAppVariant.ANDROID;

  const link = isAndroid ? `${androidLink}` : `${iosLink}`;

  const newUrl = new URL(link);

  const urlSearchParams = new URLSearchParams(filteredUtmParams);

  urlSearchParams.forEach((value, key) => {
    newUrl.searchParams.set(key, value);
  });

  const mobileLinkWithUtmParams = newUrl.toString();

  const onButtonClick = () => {
    window.open(mobileLinkWithUtmParams, '_blank');
  };

  const icon = isAndroid ? (
    <PlayStoreIcon className="size-8" />
  ) : (
    <AppStoreIcon className="size-8 text-primary" />
  );

  const title = isAndroid ? 'Google Play' : 'App Store';

  const description = isAndroid ? 'Get it on' : 'Download on the';

  const shouldShowButton = isAndroid ? !!androidLink : !!iosLink;

  return {
    onButtonClick,
    icon,
    title,
    description,
    shouldShowButton,
  };
};
