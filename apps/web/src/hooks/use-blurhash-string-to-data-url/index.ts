'use client';

import { convertBlurhashStringToDataUrl } from '@repo/utils/blurhash';
import { useMemo } from 'react';

export const useBlurhashStringToDataUrl = (blurhashString: string) => {
  return useMemo(
    () => convertBlurhashStringToDataUrl(blurhashString),
    [blurhashString]
  );
};
