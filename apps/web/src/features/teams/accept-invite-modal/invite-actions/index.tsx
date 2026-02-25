import type { FC } from 'react';

import { Button } from '@repo/ui/button';
import { Spinner } from '@/components/spinner';

interface InviteActionsProps {
  teamName: string;
  isPendingJoinOrganization: boolean;
  onAccept: () => void;
  onDecline: () => void;
  isPendingCancelInvitation: boolean;
}

export const InviteActions: FC<InviteActionsProps> = ({
  teamName,
  isPendingJoinOrganization,
  onAccept,
  onDecline,
  isPendingCancelInvitation,
}) => {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Button
        variant="brand"
        size="lg"
        shape="rect"
        className="w-full"
        onClick={onAccept}
        disabled={isPendingJoinOrganization}
      >
        Join {teamName}
        {isPendingJoinOrganization && <Spinner />}
      </Button>

      <Button
        variant="ghost"
        size="md"
        className="hidden text-label-md font-medium text-primary"
        onClick={onDecline}
      >
        Decline {isPendingCancelInvitation && <Spinner />}
      </Button>
    </div>
  );
};
