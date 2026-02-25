'use client';

import type { UserbackWidget } from '@userback/widget';
import type { UserbackFeatureUsage } from './service-feedback-store.types';
import { FeatureList } from '@repo/constants/features';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ONE_DAY_IN_MS } from '@repo/constants/time';
import { FEEDBACK_TRIGGER_COUNT } from '@repo/constants/userback';
import { create } from 'zustand';

import { persist } from 'zustand/middleware';

interface ServiceFeedbackState {
  usage: Record<FeatureList, UserbackFeatureUsage>;
  recordInteraction: (
    feature: FeatureList,
    surveyId: string,
    userback?: UserbackWidget | null
  ) => void;
  resetFeature: (feature: FeatureList) => void;
}

export const useServiceFeedbackStore = create<ServiceFeedbackState>()(
  persist(
    (set, get) => ({
      usage: {
        [FeatureList.AI_CHAT]: {
          count: 0,
          triggeredAt: null,
        },
        [FeatureList.IMAGE_GENERATION]: {
          count: 0,
          triggeredAt: null,
        },
        [FeatureList.AI_DOCS]: {
          count: 0,
          triggeredAt: null,
        },
      },

      recordInteraction: (feature, surveyId, userback) => {
        const data = get().usage[feature];

        if (data.triggeredAt) {
          const diffInDays = (Date.now() - data.triggeredAt) / ONE_DAY_IN_MS;

          if (diffInDays >= 20) {
            get().resetFeature(feature);
          } else {
            return;
          }
        }

        const next: UserbackFeatureUsage = {
          ...data,
          count: data.count + 1,
        };

        if (next.count >= FEEDBACK_TRIGGER_COUNT && userback) {
          userback.openSurvey(surveyId);
          next.triggeredAt = Date.now();
        }

        set({
          usage: {
            ...get().usage,
            [feature]: next,
          },
        });
      },

      resetFeature: (feature) => {
        const usage = { ...get().usage };
        usage[feature] = { count: 0, triggeredAt: null };

        set({ usage });
      },
    }),
    {
      name: LOCAL_STORAGE_KEYS.FEATURE_FEEDBACK_USAGE,
    }
  )
);
