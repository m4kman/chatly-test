import type { RefObject } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';
import type { InviteMemberSchemaType } from '@/schemas/teams/invite-member';
import { useCallback, useState } from 'react';
import { CreateTeamKeys } from '@/schemas/teams/create-team';

interface UseTeamsUIProps {
  formHook: UseFormReturn<CreateTeamSchemaType | InviteMemberSchemaType>;
  inputRef: RefObject<HTMLInputElement | null>;
}

export const useTeamsUI = ({ formHook, inputRef }: UseTeamsUIProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleRemoveChip = useCallback(
    (index: number) => {
      const current = formHook.getValues(CreateTeamKeys.EMAILS) ?? [];
      formHook.setValue(
        CreateTeamKeys.EMAILS,
        current.filter((_, i) => i !== index)
      );
      formHook.clearErrors(CreateTeamKeys.EMAILS);
      inputRef.current?.focus();
    },
    [formHook, inputRef]
  );

  const addChips = useCallback(
    (raw: string) => {
      const newEmails = raw
        .split(/[,\s]+/)
        .map((e) => e.trim())
        .filter(Boolean);

      if (newEmails.length === 0) return;

      const current = formHook.getValues(CreateTeamKeys.EMAILS) ?? [];
      const existing = new Set(current);
      const unique = newEmails.filter((e) => !existing.has(e));

      if (unique.length > 0) {
        formHook.setValue(CreateTeamKeys.EMAILS, [...current, ...unique]);
        formHook.clearErrors(CreateTeamKeys.EMAILS);
      }
    },
    [formHook]
  );

  const handleInputChange = useCallback(
    (value: string) => {
      // Check for either comma or space as delimiter for chip addition
      if (value.includes(',') || value.includes(' ')) {
        // Split by both comma and whitespace (at least one required), retains empty splits for subsequent check
        const parts = value.split(/[,\s]+/);
        const remainder = parts.pop() ?? '';
        const toAdd = parts
          .map((p) => p.trim())
          .filter(Boolean)
          .join(',');

        if (toAdd) {
          addChips(toAdd);
        }

        setInputValue(remainder);
      } else {
        setInputValue(value);
      }
    },
    [addChips]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (inputValue.trim()) {
          addChips(inputValue);
          setInputValue('');
        }
      }

      if (e.key === 'Backspace' && !inputValue) {
        e.preventDefault();
        const current = formHook.getValues(CreateTeamKeys.EMAILS) ?? [];
        if (current.length > 0) {
          formHook.setValue(CreateTeamKeys.EMAILS, current.slice(0, -1));
          formHook.clearErrors(CreateTeamKeys.EMAILS);
        }
      }
    },
    [inputValue, addChips, formHook]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData('text');
      if (pasted) {
        addChips(pasted);
        setInputValue('');
      }
    },
    [addChips]
  );

  return {
    handleRemoveChip,
    addChips,
    inputValue,
    setInputValue,
    handleInputChange,
    handleKeyDown,
    handlePaste,
  };
};
