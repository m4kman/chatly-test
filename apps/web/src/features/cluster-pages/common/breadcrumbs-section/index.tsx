import type { FC } from 'react';
import type { BreadcrumbItem } from '@/types/strapi/cluster-pages/cluster-page-components';
import {
  Breadcrumb,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbItem as Item,
} from '@repo/ui/breadcrumb';
import { cn } from '@repo/ui/cn';

import { Fragment } from 'react';

interface BreadcrumbProps {
  breadcrumbs?: BreadcrumbItem[];
}

export const BreadcrumbsSection: FC<BreadcrumbProps> = ({ breadcrumbs }) => {
  const shouldShowBreadcrumbs = breadcrumbs && breadcrumbs.length > 0;

  return (
    <div
      className={cn(
        'flex w-full items-center justify-start py-4 text-secondary',
        { 'h-6 tablet:h-7': !shouldShowBreadcrumbs }
      )}
    >
      {shouldShowBreadcrumbs && (
        <Breadcrumb>
          <BreadcrumbList className="gap-0.5">
            <Item className="text-body-sm font-medium hover:text-primary active:underline tablet:text-body-md">
              <BreadcrumbLink href={breadcrumbs[0].pageLink}>
                {breadcrumbs[0].pageTitle}
              </BreadcrumbLink>
            </Item>
            <BreadcrumbSeparator className="flex items-center justify-center">
              /
            </BreadcrumbSeparator>
            {breadcrumbs.slice(1, breadcrumbs.length - 1).map((item) => (
              <Fragment key={item.id}>
                <Item className="text-body-sm font-medium tablet:text-body-md">
                  <BreadcrumbLink href={item.pageLink}>
                    {item.pageTitle}
                  </BreadcrumbLink>
                </Item>
                <BreadcrumbSeparator className="flex items-center justify-center">
                  /
                </BreadcrumbSeparator>
              </Fragment>
            ))}
            <Item className="text-body-sm font-medium text-brand tablet:text-body-md">
              <BreadcrumbPage>
                {breadcrumbs[breadcrumbs.length - 1].pageTitle}
              </BreadcrumbPage>
            </Item>
          </BreadcrumbList>
        </Breadcrumb>
      )}
    </div>
  );
};
