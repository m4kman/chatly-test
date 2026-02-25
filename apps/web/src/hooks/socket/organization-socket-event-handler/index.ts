'use client';

import type { PublicationContext } from 'centrifuge';
import { useCallback } from 'react';

import { ORGANIZATION_SOCKET_EVENTS } from './constants';
import { useHandleOrganizationCreditEvents } from './hooks/use-handle-organization-credit-events';
import { useHandleOrganizationEvents } from './hooks/use-handle-organization-events';
import { useHandleOrganizationUserEvents } from './hooks/use-handle-organization-user-events';
import { useHandleOrganizationUserInvitationEvents } from './hooks/use-handle-organization-user-invitation-events';
import { useHandleOrganizationUserJoinRequestEvents } from './hooks/use-handle-organization-user-join-request-events';

export const useOrganizationSocketEventHandler = () => {
  const {
    handleOrganizationCreditConsumedEvent,
    handleOrganizationCreditRevertedEvent,
  } = useHandleOrganizationCreditEvents();

  const { handleOrganizationUpdateEvent, handleOrganizationDeleteEvent } =
    useHandleOrganizationEvents();

  const {
    handleOrganizationUserCreateEvent,
    handleOrganizationUserUpdateEvent,
    handleOrganizationUserDeleteEvent,
  } = useHandleOrganizationUserEvents();

  const {
    handleOrganizationUserInvitationAcceptedEvent,
    handleOrganizationUserInvitationDeletedEvent,
    handleOrganizationUserInvitationSentEvent,
  } = useHandleOrganizationUserInvitationEvents();

  const {
    handleOrganizationUserJoinRequestAcceptedEvent,
    handleOrganizationUserJoinRequestCancelledEvent,
    handleOrganizationUserJoinRequestPendingEvent,
    handleOrganizationUserJoinRequestRejectedEvent,
  } = useHandleOrganizationUserJoinRequestEvents();

  const handleOrganizationSocketEvent = useCallback(
    (ctx: PublicationContext) => {
      switch (ctx.data.type) {
        // Credit events
        case ORGANIZATION_SOCKET_EVENTS.CREDIT_CONSUMED:
          handleOrganizationCreditConsumedEvent();
          break;
        case ORGANIZATION_SOCKET_EVENTS.CREDIT_REVERTED:
          handleOrganizationCreditRevertedEvent();
          break;
        // Organization events
        case ORGANIZATION_SOCKET_EVENTS.ORG_UPDATED:
          handleOrganizationUpdateEvent(ctx.data.data.org.id);
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_DELETED:
          handleOrganizationDeleteEvent();
          break;
        // Organization user events
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_ADDED:
          handleOrganizationUserCreateEvent(ctx.data.data.org_user?.org_id);
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_UPDATED:
          handleOrganizationUserUpdateEvent(ctx.data.data.org_user?.org_id);
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_REMOVED:
          handleOrganizationUserDeleteEvent(ctx.data.data.org_user?.org_id);
          break;
        // Organization user invitation events
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_INVITATION_ACCEPTED:
          handleOrganizationUserInvitationAcceptedEvent(
            ctx.data.data.org_invitation?.org_id
          );
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_INVITATION_DELETED:
          handleOrganizationUserInvitationDeletedEvent(
            ctx.data.data.org_invitation?.org_id
          );
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_INVITATION_SENT:
          handleOrganizationUserInvitationSentEvent(
            ctx.data.data.org_invitations?.[0]?.org_id
          );
          break;
        // Organization user join request events
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_JOIN_REQUEST_ACCEPTED:
          handleOrganizationUserJoinRequestAcceptedEvent(
            ctx.data.data.org_join_request?.org_id
          );
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_JOIN_REQUEST_CANCELLED:
          handleOrganizationUserJoinRequestCancelledEvent(
            ctx.data.data.org_join_request?.org_id
          );
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_JOIN_REQUEST_PENDING:
          handleOrganizationUserJoinRequestPendingEvent(
            ctx.data.data.org_join_request?.org_id
          );
          break;
        case ORGANIZATION_SOCKET_EVENTS.ORG_USER_JOIN_REQUEST_REJECTED:
          handleOrganizationUserJoinRequestRejectedEvent(
            ctx.data.data.org_join_request?.org_id
          );
          break;
        default:
          break;
      }
    },
    [
      handleOrganizationCreditConsumedEvent,
      handleOrganizationCreditRevertedEvent,
      handleOrganizationUpdateEvent,
      handleOrganizationDeleteEvent,
      handleOrganizationUserCreateEvent,
      handleOrganizationUserUpdateEvent,
      handleOrganizationUserDeleteEvent,
      handleOrganizationUserInvitationAcceptedEvent,
      handleOrganizationUserInvitationDeletedEvent,
      handleOrganizationUserInvitationSentEvent,
      handleOrganizationUserJoinRequestAcceptedEvent,
      handleOrganizationUserJoinRequestCancelledEvent,
      handleOrganizationUserJoinRequestPendingEvent,
      handleOrganizationUserJoinRequestRejectedEvent,
    ]
  );

  return { handleOrganizationSocketEvent };
};
