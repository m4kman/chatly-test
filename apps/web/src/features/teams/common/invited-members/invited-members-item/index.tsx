'use client';

import type { FC } from 'react';

import type { OrganizationInvitation } from '@/schemas/organization-schema';

interface InvitedMemberItemProps {
  member: OrganizationInvitation;
  onCancel?: (member: OrganizationInvitation) => void;
}

export const InvitedMembersItem: FC<InvitedMemberItemProps> = ({ member }) => {
  const initial = (member.email?.[0] ?? '?').toUpperCase();

  return (
    <div className="flex w-full min-w-0 flex-1 items-center justify-between gap-2 rounded-xl py-1.5 pr-3 pl-1.5 desktop-sm:max-w-full">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-tertiary tablet:hidden desktop-sm:flex">
          <span className="text-label-md text-tertiary">{initial}</span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-label-xs text-tertiary">
            {member.email}
          </span>
        </div>
      </div>

      <span className="shrink-0 text-label-sm text-tertiary">Pending</span>
    </div>
  );
};
