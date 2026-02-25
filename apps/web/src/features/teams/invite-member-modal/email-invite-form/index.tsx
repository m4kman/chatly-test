'use client';

import type { FC, RefObject } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { InviteMemberSchemaType } from '@/schemas/teams/invite-member';

import { Button } from '@repo/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';

import { useFormState, useWatch } from 'react-hook-form';
import { Chip } from '@/components/chip';
import { Spinner } from '@/components/spinner';
import { CreateTeamKeys } from '@/schemas/teams/create-team';

interface EmailInviteFormProps {
  formHook: UseFormReturn<InviteMemberSchemaType>;
  inputValue: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onInputChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  onRemoveChip: (index: number) => void;
  onSubmit: () => void;
  isPendingSendInvitation: boolean;
  canInviteMoreMembers: boolean;
}

export const EmailInviteForm: FC<EmailInviteFormProps> = ({
  formHook,
  inputValue,
  inputRef,
  onInputChange,
  onKeyDown,
  onPaste,
  onRemoveChip,
  onSubmit,
  isPendingSendInvitation,
  canInviteMoreMembers,
}) => {
  const { errors } = useFormState(formHook);
  const emails = useWatch({ control: formHook.control, name: 'emails' });
  const totalCount = emails.length + (inputValue.trim() ? 1 : 0);

  return (
    <Form {...formHook}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex flex-col gap-1.5 rounded-b-2xl border border-secondary bg-surface-variant p-4"
      >
        <FormField
          control={formHook.control}
          name={CreateTeamKeys.EMAILS}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1.5">
              <FormLabel className="m-0 text-label-sm text-primary">
                Start adding emails
              </FormLabel>
              <div className="flex items-start gap-1.5">
                <FormControl>
                  <div className="scrollbar-minimal flex max-h-[104px] min-h-8 w-full flex-1 cursor-text flex-wrap items-center gap-1 overflow-y-auto rounded-[10px] bg-fill-tertiary p-1">
                    {emails.map((email, index) => (
                      <Chip.Root
                        // eslint-disable-next-line react/no-array-index-key
                        key={index}
                        className="max-w-full min-w-0"
                        size="sm"
                        crossable
                        error={
                          !!(errors.emails?.message as string)?.includes(email)
                        }
                        onCrossClick={() => onRemoveChip(index)}
                      >
                        <span className="truncate">{email}</span>
                      </Chip.Root>
                    ))}
                    <input
                      {...field}
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => onInputChange(e.target.value)}
                      onKeyDown={onKeyDown}
                      onPaste={onPaste}
                      disabled={!canInviteMoreMembers}
                      placeholder={
                        emails.length === 0
                          ? 'Type emails, comma separated'
                          : ''
                      }
                      className="min-w-[120px] flex-1 border-none bg-transparent px-1 text-label-md text-primary outline-none placeholder:text-tertiary"
                    />
                  </div>
                </FormControl>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  className="relative"
                  onClick={onSubmit}
                  disabled={isPendingSendInvitation || !canInviteMoreMembers}
                >
                  Invite{totalCount > 0 && ` (${totalCount})`}
                  {isPendingSendInvitation && <Spinner className="size-4" />}
                </Button>
              </div>
              {errors.emails && <FormMessage className="mt-1 text-label-xs" />}
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};
