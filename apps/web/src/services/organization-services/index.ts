import type { OrganizationCreditsResponse } from './organization-services.types';
import type {
  AcceptInvitationArgs,
  AcceptInvitationResponse,
  CancelInvitationArgs,
  CreateOrganizationArgs,
  CreateOrganizationResponse,
  GetInvitationDetailsByTokenArgs,
  GetInvitationDetailsByTokenResponse,
  GetInvitationTokenArgs,
  GetInvitationTokenResponse,
  GetOrganizationDetailsResponse,
  GetOrganizationInvitationsResponse,
  GetOrganizationJoinRequestsResponse,
  GetOrganizationsResponse,
  GetOrganizationUsersResponse,
  GetRecommendedOrganizationsResponse,
  GetUserJoinRequestsResponse,
  JoinOrganizationArgs,
  RemoveOrganizationUserArgs,
  SendInvitationArgs,
  SettleRequestArgs,
} from '@/types/organization';
import { ORGANIZATION_ROLE } from '@/constants/organization-constants';
import { xipeClient } from '@/libs/api-clients/xipe-client';

export const getOrganizations = async () => {
  const { data } = await xipeClient.get<GetOrganizationsResponse>(
    '/org',
    { params: { page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getOrganizationDetails = async (orgId: string) => {
  const { data } = await xipeClient.get<GetOrganizationDetailsResponse>(
    `/org/${orgId}`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getOrganizationUsers = async (orgId: string) => {
  const { data } = await xipeClient.get<GetOrganizationUsersResponse>(
    `/org/user/${orgId}`,
    { params: { page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getOrganizationInvitations = async (orgId: string) => {
  const { data } = await xipeClient.get<GetOrganizationInvitationsResponse>(
    '/org/invite',
    { params: { org_id: orgId, page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getOrganizationJoinRequests = async (orgId: string) => {
  const { data } = await xipeClient.get<GetOrganizationJoinRequestsResponse>(
    `/org/${orgId}/requests`,
    { params: { page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getUserJoinRequests = async () => {
  const { data } = await xipeClient.get<GetUserJoinRequestsResponse>(
    '/org/user/requests',
    { params: { page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const createOrganization = async ({
  name,
  thumbnail,
}: CreateOrganizationArgs) => {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('is_public', 'true');
  formData.append('file', thumbnail);

  const { data } = await xipeClient.post<CreateOrganizationResponse>(
    '/org',
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const joinOrganization = async ({ orgId }: JoinOrganizationArgs) => {
  const { data } = await xipeClient.post(`/org/${orgId}/join`, null, {
    throwOnError: true,
  });

  return data;
};

export const sendInvitation = async ({
  orgId,
  invites,
}: SendInvitationArgs) => {
  const formData = new FormData();
  formData.append('org_id', orgId);
  formData.append('invites', JSON.stringify(invites));

  const { data } = await xipeClient.post(
    '/org/invite',
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const acceptInvitation = async ({ token }: AcceptInvitationArgs) => {
  const { data } = await xipeClient.post<AcceptInvitationResponse>(
    `/org/invite/tokens/${token}`,
    null,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const settleRequest = async ({
  requestId,
  status,
}: SettleRequestArgs) => {
  const formData = new FormData();

  formData.append('status', status);
  const { data } = await xipeClient.patch<AcceptInvitationResponse>(
    `/org/requests/${requestId}`,
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const cancelInvitation = async ({
  invitationId,
}: CancelInvitationArgs) => {
  const { data } = await xipeClient.delete(
    `/org/invite/${invitationId}`,
    null,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getInvitationToken = async ({ orgId }: GetInvitationTokenArgs) => {
  const { data } = await xipeClient.get<GetInvitationTokenResponse>(
    `/org/invite/token`,
    { params: { org_id: orgId, role: ORGANIZATION_ROLE.MEMBER } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getInvitationDetailsByToken = async ({
  token,
}: GetInvitationDetailsByTokenArgs) => {
  const { data } = await xipeClient.get<GetInvitationDetailsByTokenResponse>(
    `/org/invite/tokens/${token}`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getRecommendedOrganizations = async () => {
  const { data } = await xipeClient.get<GetRecommendedOrganizationsResponse>(
    '/org/recommendation',
    { params: { page: String(1), pageSize: String(500) } },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const removeOrganizationUser = async ({
  orgId,
  userId,
}: RemoveOrganizationUserArgs) => {
  const formData = new FormData();
  formData.append('org_id', orgId);
  formData.append('user_id', userId);

  const { data } = await xipeClient.delete(
    '/org/user',
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getOrganizationCredits = async (orgId: string) => {
  const searchParams = new URLSearchParams();
  searchParams.set('org_id', orgId);
  const { data } = await xipeClient.get<OrganizationCreditsResponse>(
    `/credit?${searchParams.toString()}`,
    {},
    {
      throwOnError: true,
    }
  );

  return data;
};
