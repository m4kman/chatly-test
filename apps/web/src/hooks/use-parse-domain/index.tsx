import { useMemo } from 'react';
import { parse } from 'tldts';

export const useParseDomain = (url: string) => {
  const domain = useMemo(
    () => parse(url).domainWithoutSuffix ?? (url.split('/').pop() || url),
    [url]
  );

  return domain;
};
