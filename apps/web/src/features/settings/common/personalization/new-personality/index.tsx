'use client';

import type { FC } from 'react';
import type { UserPersonality } from '@/services/user/user-service.types';
import { ArrowLeftIcon } from '@repo/icons/arrow-left';
import { PlusIcon } from '@repo/icons/plus';
import { Button } from '@repo/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';

import TextareaAutosize from 'react-textarea-autosize';
import { Chip } from '@/components/chip';
import { Input } from '@/components/input';
import { NewPersonalityKeys } from '@/schemas/new-personality';

import { SettingsFooter } from '../../settings-footer';
import { SettingsHeader } from '../../settings-header';

import { TRAIT_SUGGESTIONS } from './new-personality.constants';
import { useNewPersonality } from './use-new-personality';

interface NewPersonalityProps {
  onClose: () => void;
  onBack?: () => void;
  editingPersonality?: UserPersonality | null;
}

export const NewPersonality: FC<NewPersonalityProps> = ({
  onClose,
  onBack,
  editingPersonality,
}) => {
  const {
    formHook,
    isEditing,
    isPending,
    inputVariant,
    chipVariant,
    onSubmitForm,
    handleTraitClick,
  } = useNewPersonality({
    onBack,
    editingPersonality,
  });

  return (
    <Form {...formHook}>
      <form
        className="flex size-full flex-col"
        onSubmit={formHook.handleSubmit(onSubmitForm)}
      >
        <div className="scrollbar-none flex flex-1 flex-col gap-6 overflow-y-auto pb-4">
          <div className="flex flex-col gap-2">
            {onBack && (
              <Button
                variant="secondary"
                size="sm"
                className="w-fit"
                onClick={onBack}
              >
                <ArrowLeftIcon />
                Back
              </Button>
            )}
            <SettingsHeader.Root>
              <SettingsHeader.Content>
                <SettingsHeader.Title>
                  {isEditing ? 'Edit personality' : 'Create new personality'}
                </SettingsHeader.Title>
                <SettingsHeader.Description>
                  Describe a role, and Chatly will build a unique persona that
                  thinks and speaks exactly like you.
                </SettingsHeader.Description>
              </SettingsHeader.Content>
            </SettingsHeader.Root>
          </div>

          <div className="flex flex-col gap-6">
            <FormField
              control={formHook.control}
              name={NewPersonalityKeys.NAME}
              render={({ field }) => {
                return (
                  <FormItem className="flex flex-col space-y-1.5">
                    <FormLabel className="text-body-sm">
                      What should we call you?
                    </FormLabel>
                    <FormControl>
                      <Input
                        size={inputVariant}
                        placeholder="John Smith"
                        className="text-primary ring-0 hover:placeholder:text-tertiary focus:border-inverse"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={formHook.control}
              name={NewPersonalityKeys.PRESET_NAME}
              render={({ field }) => {
                return (
                  <FormItem className="flex flex-col space-y-1.5">
                    <FormLabel className="text-body-sm">
                      Personality Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        size={inputVariant}
                        placeholder="Work"
                        className="text-primary ring-0 hover:placeholder:text-tertiary focus:border-inverse"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              control={formHook.control}
              name={NewPersonalityKeys.OCCUPATION}
              render={({ field }) => {
                return (
                  <FormItem className="flex flex-col space-y-1.5">
                    <FormLabel className="text-body-sm">
                      What do you do?
                    </FormLabel>
                    <FormControl>
                      <Input
                        size={inputVariant}
                        placeholder="Software Engineer"
                        className="text-primary ring-0 hover:placeholder:text-tertiary focus:border-inverse"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              control={formHook.control}
              name={NewPersonalityKeys.TRAITS}
              render={({ field }) => {
                return (
                  <FormItem className="flex flex-col space-y-1.5">
                    <FormLabel className="text-body-sm">
                      What traits should Chatly have?
                    </FormLabel>
                    <FormControl>
                      <TextareaAutosize
                        className="w-full resize-none rounded-xl border border-secondary bg-transparent px-3.5 py-2.5 text-label-lg text-primary placeholder:text-tertiary hover:border-secondary-hover focus:border-inverse focus:ring-0 focus:outline-hidden tablet:text-label-md"
                        placeholder="Be talkative and conversational."
                        minRows={6}
                        maxLength={1000}
                        {...field}
                      />
                    </FormControl>
                    <span className="shrink-0 text-end text-body-sm text-tertiary">
                      {field.value?.length ?? 0}/1000
                    </span>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {TRAIT_SUGGESTIONS.map((trait) => (
                          <Chip.Root
                            key={trait.id}
                            size={chipVariant}
                            onClick={() => handleTraitClick(trait.label)}
                          >
                            <Chip.StartIcon
                              startIcon={<PlusIcon className="size-3" />}
                            />
                            {trait.label}
                          </Chip.Root>
                        ))}
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              control={formHook.control}
              name={NewPersonalityKeys.ADDITIONAL_CONTEXT}
              render={({ field }) => {
                return (
                  <FormItem className="flex flex-col space-y-1.5">
                    <FormLabel className="text-body-sm">
                      Anything else Chatly should know about you?
                    </FormLabel>
                    <FormControl>
                      <TextareaAutosize
                        className="w-full resize-none rounded-xl border border-secondary bg-transparent px-3.5 py-2.5 text-label-lg text-primary placeholder:text-tertiary hover:border-secondary-hover focus:border-inverse focus:ring-0 focus:outline-hidden tablet:text-label-md"
                        placeholder="Interests, values, or preferences to keep in mind"
                        minRows={6}
                        maxLength={1000}
                        {...field}
                      />
                    </FormControl>
                    <div className="flex justify-end">
                      <span className="text-body-sm text-tertiary">
                        {field.value?.length ?? 0}/1000
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>
        </div>
        <SettingsFooter
          enabled={formHook.formState.isDirty}
          onCancel={onClose}
          submitType
          isLoading={isPending}
          className="w-[calc(100%+44px)] -translate-x-5"
        />
      </form>
    </Form>
  );
};
