import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useState } from 'react';

import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useIsLaptop } from '@/hooks/media-query';

export const useAspectRatioSelection = () => {
  const [
    isAspectRatioSelectionDropdownOpen,
    setIsAspectRatioSelectionDropdownOpen,
  ] = useState(false);

  const isLaptop = useIsLaptop();
  const imageGenAspectRatios = useRemoteConfigStoreContext(
    (state) => state.imageGenAspectRatios
  );

  const { aspectRatiosList, currentAspectRatio, setCurrentAspectRatio } =
    useImageGenConfigContext();

  const handleDropdownValueChange = (value: string) => {
    const newAspectRatio = imageGenAspectRatios.find(
      (ratio) => ratio.value === value
    );
    if (newAspectRatio) {
      setCurrentAspectRatio(newAspectRatio);
    }
  };

  return {
    aspectRatios: aspectRatiosList,
    currentAspectRatio,
    setCurrentAspectRatio,
    handleDropdownValueChange,
    isLaptop,
    isAspectRatioSelectionDropdownOpen,
    setIsAspectRatioSelectionDropdownOpen,
  };
};
