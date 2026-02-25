import type { FeatureList } from '@repo/constants/features';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useCallback } from 'react';

import { useUserbackContext } from '@/contexts/userback-context';
import { useServiceFeedbackStore } from '@/stores/service-feedback-store';

export const useUpdateServiceFeedbackState = () => {
  const surveyId = useRemoteConfigStoreContext(
    (state) => state.userback.serviceSurveyId
  );

  const { userback } = useUserbackContext();
  const recordInteraction = useServiceFeedbackStore(
    (state) => state.recordInteraction
  );

  const updateServiceFeedback = useCallback(
    (feature: FeatureList) => {
      if (!userback) return;
      recordInteraction(feature, surveyId, userback);
    },
    [recordInteraction, surveyId, userback]
  );

  return updateServiceFeedback;
};
