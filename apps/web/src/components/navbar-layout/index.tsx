import type { PropsWithChildrenAndClassName } from '@repo/types/common';
import type { FC, HTMLAttributes } from 'react';

import { cn } from '@repo/ui/cn';

const NavbarRoot: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return (
    <nav
      className={cn(
        'sticky top-0 z-40 grid h-16 w-full place-items-center',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">{children}</div>
    </nav>
  );
};

const NavbarStart: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return <div className={cn('flex items-center', className)}>{children}</div>;
};

const NavbarCenter: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('flex w-fit items-center justify-center', className)}>
      {children}
    </div>
  );
};

const NavbarEnd: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return <div className={cn('flex items-center', className)}>{children}</div>;
};

const NavbarItem = ({
  ref,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  ref?: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div
      ref={ref}
      className={cn('flex items-center transition-all duration-500', className)}
      {...props}
    >
      {children}
    </div>
  );
};

NavbarRoot.displayName = 'NavbarRoot';
NavbarStart.displayName = 'NavbarStart';
NavbarCenter.displayName = 'NavbarCenter';
NavbarEnd.displayName = 'NavbarEnd';
NavbarItem.displayName = 'NavbarItem';

export const NavbarLayout = {
  Root: NavbarRoot,
  Start: NavbarStart,
  Center: NavbarCenter,
  End: NavbarEnd,
  Item: NavbarItem,
};
