import type { FC } from 'react';
import type { BreadcrumbItem } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import {
  Breadcrumb,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbItem as Item,
} from '@repo/ui/breadcrumb';
import { cn } from '@repo/ui/cn';
import { usePathname } from 'next/navigation';

import { Fragment } from 'react';

interface BreadcrumbLandingPagesProps {
  breadcrumbs:
    | {
        breadcrumbItem: BreadcrumbItem[];
      }
    | undefined;
}
export const BreadcrumbLandingPages: FC<BreadcrumbLandingPagesProps> = ({
  breadcrumbs,
}) => {
  const breadcrumbItems = breadcrumbs?.breadcrumbItem ?? [];
  const pathname = usePathname();

  return (
    <Breadcrumb>
      <BreadcrumbList className="gap-2">
        {breadcrumbItems.map((item) => (
          <Fragment key={item.id}>
            <Item
              key={item.id}
              className={cn('text-body-sm text-primary', {
                'font-semibold': item.pageLink.includes(pathname),
              })}
            >
              <BreadcrumbLink href={item.pageLink}>
                {item.pageTitle}
              </BreadcrumbLink>
            </Item>
            <BreadcrumbSeparator className="flex items-center justify-center last:hidden">
              <ChevronRightIcon className="size-[18px] text-secondary" />
            </BreadcrumbSeparator>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
