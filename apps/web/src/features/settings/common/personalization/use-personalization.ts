import type { UserPersonality } from '@/services/user/user-service.types';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from '@/components/toast';
import { useUpdateUserSettings } from '@/hooks/user';
import { useDeleteUserPersonality } from '@/hooks/user-personalities';
import { useUserPersonalitiesStore } from '@/stores/user-personalities-store';

interface UsePersonalizationProps {
  onClose: () => void;
}

export const usePersonalization = ({ onClose }: UsePersonalizationProps) => {
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingPersonality, setEditingPersonality] =
    useState<UserPersonality | null>(null);
  const { selectedPersonality, setSelectedPersonality } =
    useUserPersonalitiesStore((state) => state);
  const [localSelection, setLocalSelection] = useState<UserPersonality | null>(
    () => selectedPersonality
  );

  const personalities = useUserPersonalitiesStore(
    (state) => state.allPersonalities
  );
  const { mutate: deletePreference } = useDeleteUserPersonality();
  const { mutate: updateSettings, isPending } = useUpdateUserSettings();

  const hasPersonalities = (personalities?.length ?? 0) > 0;
  const isDirty = useMemo(
    () => localSelection?.id !== selectedPersonality?.id,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [localSelection]
  );

  const handleBack = useCallback(() => {
    setShowNewForm(false);
    setEditingPersonality(null);
  }, []);

  const handleCreateNew = useCallback(() => {
    setEditingPersonality(null);
    setShowNewForm(true);
  }, []);

  const handleEditPersonality = useCallback((personality: UserPersonality) => {
    setEditingPersonality(personality);
    setShowNewForm(true);
  }, []);

  const handleDeletePersonality = useCallback(
    (personality: UserPersonality) => {
      deletePreference(personality.id, {
        onSuccess: () => {
          toast.success('Personality deleted successfully');
          if (
            selectedPersonality?.id === personality.id &&
            localSelection?.id === personality.id
          ) {
            setLocalSelection(null);
            setSelectedPersonality(null);
          } else if (localSelection?.id === personality.id) {
            setLocalSelection(selectedPersonality);
          }
        },
        onError: () => {
          toast.error('Failed to delete personality');
        },
      });
    },
    [
      deletePreference,
      localSelection,
      selectedPersonality,
      setSelectedPersonality,
    ]
  );

  const handleSelectPersonality = useCallback(
    (personality: UserPersonality) => {
      setLocalSelection(personality);
    },
    []
  );

  const handleSave = useCallback(() => {
    if (!localSelection) return;

    updateSettings(
      { selectedPersonalization: localSelection.id },
      {
        onSuccess: () => {
          setSelectedPersonality(localSelection);
          toast.success('Personality updated successfully');
        },
        onError: () => {
          toast.error('Failed to update personality');
        },
      }
    );
  }, [localSelection, updateSettings, setSelectedPersonality]);

  const handleCancel = useCallback(() => {
    setLocalSelection(selectedPersonality);
    onClose();
  }, [onClose, selectedPersonality]);

  const getIsActive = useCallback(
    (personality: UserPersonality) => {
      return personality.id === localSelection?.id;
    },
    [localSelection]
  );

  useEffect(() => {
    setLocalSelection(selectedPersonality);
  }, [selectedPersonality]);

  return {
    showNewForm,
    editingPersonality,
    personalities,
    hasPersonalities,
    isDirty,
    isPending,
    handleBack,
    handleCreateNew,
    handleEditPersonality,
    handleDeletePersonality,
    handleSelectPersonality,
    handleSave,
    handleCancel,
    getIsActive,
    setLocalSelection,
    localSelection,
  };
};
