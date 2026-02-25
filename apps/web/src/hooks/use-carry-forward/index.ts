import type { ExtraFeaturesList, FeatureList } from '@repo/constants/features';
import type { ChatFileContent } from '@/types/chat';

import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';
import { useCallback } from 'react';

export interface CarryForwardData {
  prompt?: string;
  files?: ChatFileContent[];
  feature: FeatureList | ExtraFeaturesList;
  html?: string;
  id?: string;
  title?: string;
  shouldNotRun?: boolean;
  formValues?: Record<string, string>;
  isChatMode?: boolean;
}

export const useCarryForward = <T extends CarryForwardData>() => {
  const setCarryForward = useCallback(
    (data: T, storageKey: string = SESSION_STORAGE_KEYS.CARRY_FORWARD_DATA) => {
      try {
        const serializedData = JSON.stringify(data);
        sessionStorage.setItem(storageKey, serializedData);
      } catch {
        // ignore
      }
    },
    []
  );

  const readCarryForward = useCallback(
    (
      storageKey: string = SESSION_STORAGE_KEYS.CARRY_FORWARD_DATA
    ): T | null => {
      const serializedData = sessionStorage.getItem(storageKey);

      if (serializedData === null) {
        return null;
      }

      try {
        return JSON.parse(serializedData) as T;
      } catch {
        return null;
      }
    },
    []
  );

  const clearCarryForward = useCallback(
    (storageKey: string = SESSION_STORAGE_KEYS.CARRY_FORWARD_DATA) => {
      sessionStorage.removeItem(storageKey);
    },
    []
  );

  return { setCarryForward, readCarryForward, clearCarryForward };
};
