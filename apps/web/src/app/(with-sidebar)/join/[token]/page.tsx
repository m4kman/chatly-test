import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { permanentRedirect } from 'next/navigation';
import { AcceptInviteModal } from '@/features/teams/accept-invite-modal';

interface PageProps {
  params: Promise<{
    token: string;
  }>;
}
const Page: FC<PageProps> = async ({ params }) => {
  const { token } = await params;

  if (!token) {
    return permanentRedirect(ABSOLUTE_ROUTES.CHAT);
  }

  return <AcceptInviteModal token={token} />;
};

export default Page;
