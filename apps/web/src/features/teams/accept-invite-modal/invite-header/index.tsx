import type { FC } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';

interface InviteHeaderProps {
  teamName: string;
  teamThumbnail?: string | null;
}

export const InviteHeader: FC<InviteHeaderProps> = ({
  teamName,
  teamThumbnail,
}) => {
  return (
    <>
      <h1 className="text-center text-heading-md font-semibold text-primary">
        Join {teamName}
      </h1>

      <Avatar className="size-10">
        {teamThumbnail && (
          <AvatarImage src={teamThumbnail} alt={teamName} />
        )}
        <AvatarFallback className="bg-fill-secondary text-label-md font-semibold text-primary">
          {teamName.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <p className="text-center text-heading-xs text-primary">
        You have been invited to join the team{' '}
        <span className="font-semibold">{teamName}</span>
      </p>
    </>
  );
};
