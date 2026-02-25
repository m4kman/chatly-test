import type { User } from '@repo/types/user';
import type { FC } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';

interface SignedInInfoProps {
  user: User | null;
  onSwitchAccount: () => void;
}

export const SignedInInfo: FC<SignedInInfoProps> = ({
  user,
  onSwitchAccount,
}) => {
  if (!user) return null;

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-body-sm text-secondary">You are signed in as</p>

      <div className="flex items-center gap-1.5 rounded-xl border border-secondary px-2.5 py-1.5">
        <Avatar className="size-4">
          {user.profileImageKey && (
            <AvatarImage src={user.profileImageKey} alt={user.email} />
          )}
          <AvatarFallback className="bg-fill-secondary text-[8px] font-medium text-primary">
            {user.email.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className="text-label-md font-medium text-primary">
          {user.email}
        </span>
      </div>

      <Button variant="link-accent" size="sm" onClick={onSwitchAccount}>
        Switch Account
      </Button>
    </div>
  );
};
