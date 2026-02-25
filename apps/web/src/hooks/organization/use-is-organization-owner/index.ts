import type { WithTooltip } from '@repo/ui/tooltip';
import type { ComponentProps } from 'react';
import { cn } from '@repo/ui/cn';
import { useMemo } from 'react';
import { ORGANIZATION_ROLE } from '@/constants/organization-constants';
import { useOrganizationContext } from '@/contexts/organization-context';

export const useIsOrganizationOwner = () => {
  const { selectedOrganization } = useOrganizationContext();

  const isOrganizationOwner = useMemo(
    () => selectedOrganization?.role === ORGANIZATION_ROLE.OWNER,
    [selectedOrganization?.role]
  );

  const organizationOwnerTooltipProps: Omit<
    ComponentProps<typeof WithTooltip>,
    'children'
  > = {
    content:
      'You are not an organization owner. Please contact your administrator to request an upgrade.',
    tooltipContentProps: {
      side: 'top',
      className: cn('text-body-sm w-[265px] text-center px-4 py-1', {
        hidden: isOrganizationOwner,
      }),
    },
    showArrow: true,
  };

  return {
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText: 'Request Upgrade',
  };
};
