import type {
  JoinRequest,
  Organization,
  OrganizationDetails,
  OrganizationInvitation,
  OrganizationRole,
  OrganizationUser,
} from '@/schemas/organization-schema';
import type { PaginationResponse } from '@/schemas/pagination-schema';

export interface GetOrganizationsResponse {
  message: string;
  data: Organization[];
  pagination: PaginationResponse;
}

export interface GetOrganizationDetailsResponse {
  message: string;
  data: OrganizationDetails;
}

export interface GetOrganizationUsersResponse {
  message: string;
  data: OrganizationUser[];
  pagination: PaginationResponse;
}

export interface GetOrganizationInvitationsResponse {
  message: string;
  data: OrganizationInvitation[];
  pagination: PaginationResponse;
}

export interface GetOrganizationJoinRequestsResponse {
  message: string;
  data: JoinRequest[];
  pagination: PaginationResponse;
}

export interface GetUserJoinRequestsResponse {
  message: string;
  data: JoinRequest[];
  pagination: PaginationResponse;
}

export interface CreateOrganizationArgs {
  name: string;
  thumbnail: Blob;
}

export interface CreateOrganizationResponse {
  data: {
    org_id: string;
  };
}

export interface JoinOrganizationArgs {
  orgId: string;
}

export interface InviteeData {
  email: string;
  role: OrganizationRole;
}

export interface SendInvitationArgs {
  orgId: string;
  invites: InviteeData[];
}

export interface AcceptInvitationArgs {
  token: string;
}

export interface SettleRequestArgs {
  requestId: number;
  status: string;
}

export interface CancelInvitationArgs {
  invitationId: number;
  orgId: string;
}

export interface GetInvitationTokenArgs {
  orgId: string;
  enabled?: boolean;
}

export interface GetInvitationTokenResponse {
  message: string;
  data: string;
}

export interface GetRecommendedOrganizationsResponse {
  message: string;
  data: Organization[];
}

export interface InvitationDetails {
  expires_at: string;
  id: number;
  inviter_email: string;
  inviter_id: string;
  org_id: string;
  org_name: string;
  role: string;
  token: string;
  email?: string;
}

export interface GetInvitationDetailsByTokenResponse {
  message: string;
  data: InvitationDetails;
}

export interface GetInvitationDetailsByTokenArgs {
  token: string;
}

export interface AcceptInvitationResponse {
  code: number;
  error: string;
  message: string;
  status: string;
}

export interface RemoveOrganizationUserArgs {
  orgId: string;
  userId: string;
}
