import { useState } from 'react';

export const useSourceThumbnail = () => {
  const [hasImageLoaded, setHasImageLoaded] = useState(false);

  const onImageLoad = () => {
    setHasImageLoaded(true);
  };

  return {
    hasImageLoaded,
    onImageLoad,
  };
};
