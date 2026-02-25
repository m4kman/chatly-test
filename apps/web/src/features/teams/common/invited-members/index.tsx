import type { FC } from 'react';
import type { OrganizationInvitation } from '@/schemas/organization-schema';
import { InvitedMembersItem } from './invited-members-item';

interface InvitedMembersProps {
  invitedMembers: OrganizationInvitation[];
  onCancel: (member: OrganizationInvitation) => void;
}

export const InvitedMembers: FC<InvitedMembersProps> = ({
  invitedMembers,
  onCancel,
}) => {
  if (invitedMembers.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="shrink-0 text-label-md text-tertiary">
        Members invited
      </span>
      <div className="flex flex-col gap-2">
        {invitedMembers.map((member) => (
          <InvitedMembersItem
            key={member.id}
            member={member}
            onCancel={onCancel}
          />
        ))}
      </div>
    </div>
  );
};
