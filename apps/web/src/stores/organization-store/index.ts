import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface OrganizationStore {
  organizationId: string | null;
  selectOrganization: (args: { organizationId: string | null }) => void;
  deselectOrganization: () => void;
}

export const useOrganizationStore = create<OrganizationStore>()(
  persist(
    (set) => ({
      organizationId: null,
      selectOrganization: ({ organizationId }) => set({ organizationId }),
      deselectOrganization: () => set({ organizationId: null }),
    }),
    {
      name: LOCAL_STORAGE_KEYS.ORGANIZATION_ID,
    }
  )
);
