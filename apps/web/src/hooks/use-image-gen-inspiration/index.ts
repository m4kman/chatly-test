import { useState } from 'react';

import { useBlurhashStringToDataUrl } from '../use-blurhash-string-to-data-url';

interface UseImageGenInspirationParams {
  imageUrl: string;
  styleId: string;
  blurHash: string;
}

export const useImageGenInspiration = ({
  imageUrl,
  styleId,
  blurHash,
}: UseImageGenInspirationParams) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const imageNameWithExtension = imageUrl.split('/').pop() ?? '';
  const imageName = imageNameWithExtension.split('.')[0];
  const imageQuality = styleId === '40202' ? 100 : 85;
  const newUrl = imageUrl.replace(
    imageNameWithExtension,
    // for ideogram, since the quality is low, we use q-100 for better details
    `${imageName}_w-50p_h-50p_q-${imageQuality}.webp`
  );

  const blurHashUrl = useBlurhashStringToDataUrl(blurHash);

  return {
    newUrl,
    blurHashUrl,
    isLoaded,
    setIsLoaded,
  };
};
