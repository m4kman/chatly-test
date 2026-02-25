'use client';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { useRouter } from 'next/navigation';
import { toast } from '@/components/toast';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useLogout } from '@/hooks/auth/use-logout';
import { useCancelInvitation } from '@/hooks/organization/use-cancel-invitation';
import { useGetInvitationDetailsByToken } from '@/hooks/organization/use-get-invitation-details-by-token';
import { useJoinOrganization } from '@/hooks/organization/use-join-organization';
import { useUserStoreContext } from '@/stores/user-store';

export const useAcceptInviteModal = (token: string) => {
  const router = useRouter();
  const user = useUserStoreContext((state) => state.user);
  const logout = useLogout();

  const { data: invitationDetails, isPending: isLoadingInvitationDetails } =
    useGetInvitationDetailsByToken({
      token,
      enabled: !!token,
    });

  const { mutate: cancelInvitation, isPending: isPendingCancelInvitation } =
    useCancelInvitation();

  const { refetch: refetchOrganizations } = useOrganizationContext();

  const { mutate: joinOrganization, isPending: isPendingJoinOrganization } =
    useJoinOrganization();

  const teamName = invitationDetails?.data.org_name ?? '';

  const handleAccept = () => {
    if (!token) return;

    joinOrganization(
      { orgId: invitationDetails?.data.org_id ?? '' },
      {
        onSuccess: () => {
          refetchOrganizations();
          toast.success('Invitation request sent successfully');
          router.push(ABSOLUTE_ROUTES.CHAT);
        },
        onError: () => {
          toast.error('Failed to accept invitation');
        },
      }
    );
  };

  const handleDecline = () => {
    if (!invitationDetails?.data.id) return;
    cancelInvitation(
      {
        invitationId: invitationDetails?.data.id,
        orgId: invitationDetails?.data.org_id,
      },
      {
        onSuccess: () => {
          refetchOrganizations();
          router.push(ABSOLUTE_ROUTES.CHAT);
        },
        onError: () => {
          toast.error('Failed to decline invitation');
        },
      }
    );
  };

  const handleSwitchAccount = () => {
    logout();
    router.push(ABSOLUTE_ROUTES.AUTH);
  };

  return {
    teamName,
    teamThumbnail: null,
    isLoading: isLoadingInvitationDetails,
    isInvitationError: false,
    isPendingJoinOrganization,
    user,
    handleAccept,
    handleDecline,
    handleSwitchAccount,
    isPendingCancelInvitation,
  };
};
