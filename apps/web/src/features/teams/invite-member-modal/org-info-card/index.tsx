'use client';

import type { FC } from 'react';

import type { OrganizationDetails } from '@/schemas/organization-schema';
import Image from 'next/image';

interface OrgInfoCardProps {
  orgDetails?: OrganizationDetails;
}

export const OrgInfoCard: FC<OrgInfoCardProps> = ({ orgDetails }) => {
  if (!orgDetails) return null;
  return (
    <div className="flex items-center gap-3 rounded-t-2xl border-x border-t border-secondary bg-surface px-3.5 py-3">
      <div className="relative size-10 shrink-0 overflow-hidden rounded-full">
        {orgDetails.url ? (
          <Image
            src={orgDetails?.url.thumbnail[0]}
            alt={orgDetails?.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="text-on-brand flex size-full items-center justify-center bg-fill-brand text-label-md font-medium">
            {orgDetails?.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <span className="text-label-md font-medium text-secondary">
          {orgDetails?.name}
        </span>
        <span className="text-label-md text-tertiary">{orgDetails?.role}</span>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2.5 text-label-sm text-secondary">
        <span>
          <span className="font-semibold">{orgDetails?.total_members}</span>{' '}
          assigned
        </span>
        <span>•</span>
        <span>
          <span className="font-semibold">
            {(orgDetails?.seats ?? 0) - (orgDetails?.total_members ?? 0)}
          </span>{' '}
          available
        </span>
      </div>
    </div>
  );
};
