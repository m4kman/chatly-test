'use client';

import type { TeamsConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import type { Control } from 'react-hook-form';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';
import { getCDNUrl } from '@repo/utils/cdn';
import { useTheme } from 'next-themes';
import Image from 'next/image';

import { useCallback } from 'react';
import { useWatch } from 'react-hook-form';
import { Input } from '@/components/input';
import { useIsOnlyMobile } from '@/hooks/media-query';
import { CreateTeamKeys } from '@/schemas/teams/create-team';
import { TeamIconPicker } from './team-icon-picker';

interface CreateTeamDetailsStepProps {
  control: Control<CreateTeamSchemaType>;
  teamsConfig: TeamsConfig;
  isPendingCreateOrganization: boolean;
}

const DESCRIPTION_TEXT =
  'Teams are collaborative spaces for working with colleagues, managing projects, and organizing resources.';

export const CreateTeamDetailsStep: FC<CreateTeamDetailsStepProps> = ({
  control,
  teamsConfig,
  isPendingCreateOrganization,
}) => {
  const teamName = useWatch({
    control,
    name: CreateTeamKeys.NAME,
  });

  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === 'dark';
  const isMobile = useIsOnlyMobile();
  const getImageUrl = useCallback(() => {
    if (isMobile) {
      return isDarkMode
        ? teamsConfig.createTeam.posterUrlDarkMobile
        : teamsConfig.createTeam.posterUrlLightMobile;
    }

    return isDarkMode
      ? teamsConfig.createTeam.posterUrlDark
      : teamsConfig.createTeam.posterUrlLight;
  }, [isDarkMode, isMobile, teamsConfig]);

  return (
    <div className="flex flex-1 flex-col gap-4 tablet:flex-row tablet:gap-6">
      <p className="text-label-md text-secondary tablet:hidden">
        {DESCRIPTION_TEXT}
      </p>

      <div className="relative h-[214px] w-[343px] shrink-0 overflow-hidden rounded-2xl tablet:h-[414px] tablet:w-[371px]">
        <Image
          src={getCDNUrl(getImageUrl())}
          alt="Create team illustration"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <p className="hidden text-label-md text-secondary tablet:block">
          {DESCRIPTION_TEXT}
        </p>

        <div className="flex flex-1 flex-col gap-5 tablet:justify-between">
          <div className="flex flex-col gap-5">
            <FormField
              control={control}
              name={CreateTeamKeys.NAME}
              render={({ field }) => (
                <FormItem className="flex flex-col gap-1.5">
                  <FormLabel className="m-0 text-label-sm font-normal text-secondary">
                    Team Name
                    <span className="text-critical">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Marketing Design"
                      size="md"
                      disabled={isPendingCreateOrganization}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={CreateTeamKeys.DESCRIPTION}
              render={({ field }) => (
                <FormItem className="flex flex-col gap-1.5">
                  <FormLabel className="m-0 text-label-sm font-normal text-secondary">
                    Description <span>(Optional)</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Short description about the team"
                      size="md"
                      disabled={isPendingCreateOrganization}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={control}
            name={CreateTeamKeys.ICON}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <TeamIconPicker
                    onChange={field.onChange}
                    teamName={teamName ?? ''}
                    teamIcons={teamsConfig.createTeam.teamIcons}
                    disabled={isPendingCreateOrganization}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
};
