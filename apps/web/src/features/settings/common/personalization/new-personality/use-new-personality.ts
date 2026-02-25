import type { NewPersonalitySchemaType } from '@/schemas/new-personality';
import type { UserPersonality } from '@/services/user/user-service.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';

import { useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from '@/components/toast';
import { useIsTablet } from '@/hooks/media-query';
import { useUpdateUserSettings } from '@/hooks/user';
import {
  useCreateUserPersonality,
  useUpdateUserPersonality,
} from '@/hooks/user-personalities';
import { UserPersonalitiesQueryKeys } from '@/hooks/user-personalities/user-personalities.constants';
import {
  NewPersonalityKeys,
  NewPersonalitySchema,
} from '@/schemas/new-personality';
import { useUserStoreContext } from '@/stores/user-store';

interface UseNewPersonalityParams {
  onBack?: () => void;
  editingPersonality?: UserPersonality | null;
}

export const useNewPersonality = ({
  onBack,
  editingPersonality,
}: UseNewPersonalityParams) => {
  const isEditing = !!editingPersonality;
  const { mutate: createPersonality, isPending: isCreating } =
    useCreateUserPersonality();
  const { mutate: updatePersonality, isPending: isUpdating } =
    useUpdateUserPersonality();
  const { mutateAsync: updateSettingsAsync, isPending: isUpdatingSettings } =
    useUpdateUserSettings();
  const user = useUserStoreContext((state) => state.user);
  const setUser = useUserStoreContext((state) => state.setUser);
  const queryClient = useQueryClient();

  const isMobile = !useIsTablet();

  const inputVariant = isMobile ? ('lg' as const) : ('md' as const);
  const chipVariant = isMobile ? ('lg' as const) : ('md' as const);

  const isPending = isCreating || isUpdating || isUpdatingSettings;

  const defaultValues = useMemo(
    () => ({
      name: editingPersonality?.preferences.name ?? '',
      occupation: editingPersonality?.preferences.occupation ?? '',
      traits: editingPersonality?.preferences.traits ?? '',
      additionalContext:
        editingPersonality?.preferences.additional_context ?? '',
      presetName: editingPersonality?.preferences.preset_name ?? '',
    }),
    [editingPersonality]
  );

  const formHook = useForm<NewPersonalitySchemaType>({
    resolver: zodResolver(NewPersonalitySchema),
    defaultValues,
  });

  const onSubmitForm = useCallback(
    (data: NewPersonalitySchemaType) => {
      const payload = {
        name: data.name,
        occupation: data.occupation,
        traits: data.traits || '',
        additionalContext: data.additionalContext || '',
        presetName: data.presetName || '',
      };

      if (isEditing) {
        updatePersonality(
          { ...payload, id: editingPersonality.id },
          {
            onSuccess: () => {
              toast.success('Personality updated successfully');
              formHook.reset();
              onBack?.();
            },
            onError: () => {
              toast.error('Failed to update personality');
            },
          }
        );
      } else {
        createPersonality(payload, {
          onSuccess: async (response) => {
            await updateSettingsAsync(
              { selectedPersonalization: response.id },
              {
                onSuccess: () => {
                  if (user) {
                    setUser({
                      ...user,
                      settings: {
                        ...user.settings,
                        selectedPersonality: response.id,
                      },
                    });
                  }
                  formHook.reset();
                  onBack?.();
                },
                onError: () => {
                  formHook.reset();
                  onBack?.();
                },
              }
            );
            toast.success('Personality created successfully');
            queryClient.invalidateQueries({
              queryKey: [UserPersonalitiesQueryKeys.GET_ALL],
            });
          },
          onError: () => {
            toast.error('Failed to create personality');
          },
        });
      }
    },
    [
      queryClient,
      isEditing,
      editingPersonality,
      createPersonality,
      updatePersonality,
      updateSettingsAsync,
      formHook,
      onBack,
      user,
      setUser,
    ]
  );

  const handleTraitClick = useCallback(
    (trait: string) => {
      const currentTraits = formHook.getValues(NewPersonalityKeys.TRAITS) ?? '';
      const traitsArray = currentTraits
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      if (!traitsArray.includes(trait)) {
        const newTraits =
          traitsArray.length > 0 ? `${currentTraits}, ${trait}` : trait;
        formHook.setValue(NewPersonalityKeys.TRAITS, newTraits);
      }
    },
    [formHook]
  );

  return {
    formHook,
    isPending,
    isEditing,
    inputVariant,
    chipVariant,
    onSubmitForm,
    handleTraitClick,
  };
};
