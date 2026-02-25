import type { ReactNode } from 'react';
import type { Organization } from '@/schemas/organization-schema';
import type { GetOrganizationsResponse } from '@/types/organization';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { createContext, use, useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { ORGANIZATION_VISIBILITY } from '@/constants/organization-constants';
import { useGetOrganizations } from '@/hooks/organization/use-get-organizations';
import { useOrganizationStore } from '@/stores/organization-store';

const OrganizationContext = createContext<{
  selectedOrganization: Organization | undefined;
  isLoading: boolean;
  isError: boolean;
  isPending: boolean;
  refetch: () => void;
  data: GetOrganizationsResponse | undefined;
  canCreateMoreOrganizations: boolean;
} | null>(null);

export const OrganizationProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading, isError, isPending, refetch } = useGetOrganizations({
    enabled: true,
  });

  const globalConfig = useRemoteConfigStoreContext(
    (state) => state.globalConfig
  );

  const { organizationId, selectOrganization } = useOrganizationStore(
    useShallow((state) => ({
      organizationId: state.organizationId,
      selectOrganization: state.selectOrganization,
    }))
  );

  const canCreateMoreOrganizations = useMemo(() => {
    return !!(
      data?.data?.length &&
      data?.data?.length < globalConfig.teams.maxOrgsPerUser
    );
  }, [data?.data, globalConfig]);

  const selectedOrganization = useMemo(() => {
    return (
      data?.data.find((organization) => organization.id === organizationId) ??
      data?.data.find(
        (organization) =>
          organization.visibility === ORGANIZATION_VISIBILITY.PERSONAL
      )
    );
  }, [data?.data, organizationId]);

  useEffect(() => {
    const isLocalStorageOrganizationId = localStorage.getItem(
      LOCAL_STORAGE_KEYS.ORGANIZATION_ID
    );
    if (isLocalStorageOrganizationId || !data?.data) return;

    const firstOrganization = data?.data[0];
    selectOrganization({ organizationId: firstOrganization.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const value = useMemo(
    () => ({
      selectedOrganization,
      isLoading,
      isError,
      isPending,
      refetch,
      data,
      canCreateMoreOrganizations,
    }),
    [
      selectedOrganization,
      isLoading,
      isError,
      isPending,
      refetch,
      data,
      canCreateMoreOrganizations,
    ]
  );
  return <OrganizationContext value={value}>{children}</OrganizationContext>;
};

export const useOrganizationContext = () => {
  const context = use(OrganizationContext);
  if (!context) {
    throw new Error(
      'useOrganizationContext must be used within an OrganizationProvider'
    );
  }
  return context;
};
