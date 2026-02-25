import { z } from 'zod';
import {
  ORGANIZATION_ROLE,
  ORGANIZATION_VISIBILITY,
} from '@/constants/organization-constants';

export const OrganizationRoleSchema = z.enum(ORGANIZATION_ROLE);

export type OrganizationRole = z.infer<typeof OrganizationRoleSchema>;

export const OrganizationVisibilitySchema = z.enum(ORGANIZATION_VISIBILITY);

export type OrganizationVisibility = z.infer<
  typeof OrganizationVisibilitySchema
>;

export const OrganizationAvatarSchema = z.object({
  generation: z.string().array(),
  inputs: z.string().array(),
  thumbnail: z.string().array(),
  variation: z.string().array(),
});

export const OrganizationSchema = z.object({
  id: z.string(),
  name: z.string(),
  is_public: z.boolean(),
  role: OrganizationRoleSchema,
  visibility: OrganizationVisibilitySchema.optional(),
  total_members: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  url: OrganizationAvatarSchema,
});

export type Organization = z.infer<typeof OrganizationSchema>;

export const OrganizationDetailsSchema = OrganizationSchema.extend({
  seats: z.number(),
});

export type OrganizationDetails = z.infer<typeof OrganizationDetailsSchema>;

export const OrganizationUserSchema = z.object({
  extern_user_id: z.string(),
  email: z.string().nullable(),
  username: z.string(),
  role: OrganizationRoleSchema,
  created_at: z.string(),
});

export type OrganizationUser = z.infer<typeof OrganizationUserSchema>;

export const OrganizationInvitationSchema = z.object({
  id: z.number(),
  email: z.string().nullable(),
  role: OrganizationRoleSchema,
  token: z.string(),
  expires_at: z.string(),
  inviter_id: z.string(),
});

export type OrganizationInvitation = z.infer<
  typeof OrganizationInvitationSchema
>;

export const JoinRequestSchema = z.object({
  id: z.number(),
  org_id: z.string(),
  user_id: z.string(),
  username: z.string(),
  email: z.string().nullable().optional(),
  role: OrganizationRoleSchema,
  status: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type JoinRequest = z.infer<typeof JoinRequestSchema>;
