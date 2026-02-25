'use client';

import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import Link from 'next/link';

export const SupportResources: FC = () => {
  const supportResources = useRemoteConfigStoreContext(
    (state) => state.supportResources
  );
  return (
    <div className="grid w-full grid-cols-1 gap-4 tablet:grid-cols-2">
      {supportResources.map((resource) => (
        <Link
          href={resource.link}
          target="_blank"
          key={resource.title}
          className="flex w-full items-center justify-start gap-3"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-surface p-4">
            <div
              className="text-primary [&>svg]:size-6"
              // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- SVG icon from trusted remote config
              dangerouslySetInnerHTML={{ __html: resource.icon }}
            />
          </div>
          <div className="flex flex-col items-start justify-start gap-1">
            <h2 className="text-body-md font-medium text-primary">
              {resource.title}
            </h2>
            <p className="text-body-xs text-secondary">
              {resource.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};
