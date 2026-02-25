import { usePathname, useSearchParams } from 'next/navigation';

export const useCurrentPageRedirectUrl = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getRedirectUrl = (additionalSearchParams?: Record<string, string>) => {
    const url = new URL(pathname, window.location.origin);
    searchParams.forEach((value, key) => {
      url.searchParams.append(key, value);
    });

    if (additionalSearchParams) {
      Object.entries(additionalSearchParams).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    return encodeURIComponent(url.toString());
  };

  return { getRedirectUrl };
};
