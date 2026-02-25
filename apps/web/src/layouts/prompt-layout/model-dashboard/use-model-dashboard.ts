import { useState } from 'react';
import { useIsClient } from 'usehooks-ts';

import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useIsLaptop, useIsTablet } from '@/hooks/media-query';

import { MAX_DESCRIPTION_LENGTH_UNEXPANDED } from './use-model-dashboard.constants';

export const useModelDashboard = () => {
  const { currentModelInfo } = useChatConfigContext();
  const [shouldShowFullDescription, setShouldShowFullDescription] =
    useState(false);

  const isClient = useIsClient();

  const islaptop = useIsLaptop();
  const isTablet = useIsTablet();

  let maxDescriptionLength;
  if (isClient && islaptop) {
    maxDescriptionLength = MAX_DESCRIPTION_LENGTH_UNEXPANDED.laptop;
  } else if (isClient && isTablet) {
    maxDescriptionLength = MAX_DESCRIPTION_LENGTH_UNEXPANDED.tablet;
  } else {
    maxDescriptionLength = MAX_DESCRIPTION_LENGTH_UNEXPANDED.mobile;
  }

  let description = '';
  let hasLongDescription = false;

  if (currentModelInfo?.dashboardDescription) {
    hasLongDescription =
      currentModelInfo.dashboardDescription.length > maxDescriptionLength;

    if (shouldShowFullDescription || !hasLongDescription) {
      description = currentModelInfo.dashboardDescription;
    } else {
      description = `${currentModelInfo.dashboardDescription.slice(0, maxDescriptionLength)}...`;
    }
  }

  return {
    model: currentModelInfo,
    description,
    hasLongDescription,
    shouldShowFullDescription,
    toggleFullDescription: () => {
      setShouldShowFullDescription((prev) => !prev);
    },
  };
};
