import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ReactNode,
} from 'react';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { cn } from '@repo/ui/cn';
import { Slot as SlotPrimitive } from 'radix-ui';

const Breadcrumb = ({
  ref,
  ...props
}: ComponentPropsWithoutRef<'nav'> & {
  separator?: ReactNode;
} & { ref?: React.RefObject<HTMLElement | null> }) => (
  <nav ref={ref} aria-label="breadcrumb" {...props} />
);
Breadcrumb.displayName = 'Breadcrumb';

const BreadcrumbList = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<'ol'> & {
  ref?: React.RefObject<HTMLOListElement | null>;
}) => (
  <ol
    ref={ref}
    className={cn(
      'flex flex-wrap items-center text-sm wrap-break-word text-tertiary',
      className
    )}
    {...props}
  />
);
BreadcrumbList.displayName = 'BreadcrumbList';

const BreadcrumbItem = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<'li'> & {
  ref?: React.RefObject<HTMLLIElement | null>;
}) => (
  <li
    ref={ref}
    className={cn('inline-flex items-center gap-1.5', className)}
    {...props}
  />
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

const BreadcrumbLink = ({
  ref,
  asChild,
  className,
  ...props
}: ComponentPropsWithoutRef<'a'> & {
  asChild?: boolean;
} & { ref?: React.RefObject<HTMLAnchorElement | null> }) => {
  const Comp = asChild ? SlotPrimitive.Slot : 'a';

  return (
    <Comp
      ref={ref}
      className={cn('hover:text-foreground transition-colors', className)}
      {...props}
    />
  );
};
BreadcrumbLink.displayName = 'BreadcrumbLink';

const BreadcrumbPage = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<'span'> & {
  ref?: React.RefObject<HTMLSpanElement | null>;
}) => (
  <span
    ref={ref}
    role="link"
    aria-disabled="true"
    aria-current="page"
    className={cn('text-foreground font-normal', className)}
    {...props}
  />
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

const BreadcrumbSeparator = ({
  children,
  className,
  ...props
}: ComponentProps<'li'>) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn('[&>svg]:h-3.5 [&>svg]:w-3.5', className)}
    {...props}
  >
    {children ?? <ChevronRightIcon />}
  </li>
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

const BreadcrumbEllipsis = ({
  className,
  ...props
}: ComponentProps<'span'>) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontalIcon className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = 'BreadcrumbElipssis';

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
