'use client';

import type { FC } from 'react';

import { SettingsFooter } from '../settings-footer';
import { SettingsHeader } from '../settings-header';

import { NewPersonality } from './new-personality';
import { PersonalityItem } from './personality-item';
import { usePersonalization } from './use-personalization';

interface PersonalizationProps {
  onClose: () => void;
}

export const Personalization: FC<PersonalizationProps> = ({ onClose }) => {
  const {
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
    localSelection,
  } = usePersonalization({ onClose });

  if (!hasPersonalities || showNewForm) {
    return (
      <div className="flex size-full flex-col gap-6 pr-6 pl-5">
        <NewPersonality
          onClose={onClose}
          onBack={hasPersonalities ? handleBack : undefined}
          editingPersonality={editingPersonality}
        />
      </div>
    );
  }

  return (
    <div className="flex size-full flex-col">
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto pr-6 pl-5">
        <SettingsHeader.Root>
          <SettingsHeader.Content>
            <SettingsHeader.Title>Personalization</SettingsHeader.Title>
            <SettingsHeader.Description>
              Introduce yourself to get better, more personalized responses.
            </SettingsHeader.Description>
          </SettingsHeader.Content>
          <SettingsHeader.CloseButton />
        </SettingsHeader.Root>
        <div className="flex flex-col gap-2">
          <p className="text-body-sm font-medium text-primary">Create new</p>
          <PersonalityItem isNew onClick={handleCreateNew} index={0} />
        </div>
        {hasPersonalities && (
          <div className="flex flex-col gap-2">
            <p className="text-body-sm font-medium text-primary">
              My Personalities
            </p>
            {personalities?.length &&
              personalities.map((personality, idx) => (
                <PersonalityItem
                  key={personality.id}
                  index={idx}
                  label={personality.preferences.preset_name}
                  isActive={getIsActive(personality)}
                  onClick={() => handleSelectPersonality(personality)}
                  onEdit={() => handleEditPersonality(personality)}
                  onDelete={() => handleDeletePersonality(personality)}
                />
              ))}
          </div>
        )}
      </div>
      <SettingsFooter
        enabled={isDirty}
        submitType={!!localSelection}
        onCancel={handleCancel}
        onSave={handleSave}
        isLoading={isPending}
      />
    </div>
  );
};
