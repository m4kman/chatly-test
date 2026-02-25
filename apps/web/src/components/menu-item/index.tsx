import type { PropsWithChildren } from '@repo/types/common';
import type { FC, HTMLAttributeAnchorTarget, ReactNode } from 'react';
import type { MenuItemRootVariantsProps } from './menu-item.utils';
import { cn } from '@repo/ui/cn';

import Link from 'next/link';
import { menuItemRootVariants } from './menu-item.utils';

interface MenuItemRootProps extends PropsWithChildren {
  href?: string;
  active?: boolean;
  disabled?: boolean;
  target?: HTMLAttributeAnchorTarget;
  onClick?: () => void;
  size?: MenuItemRootVariantsProps['size'];
  className?: string;
}

const MenuItemRoot: FC<MenuItemRootProps> = ({
  children,
  href,
  active,
  disabled,
  target,
  onClick,
  size = 'md',
  className,
}) => {
  if (!href) {
    return (
      <button
        className={cn(
          menuItemRootVariants({ size }),
          {
            'bg-fill-active hover:bg-fill-active': active,
          },
          className
        )}
        type="button"
        aria-disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      href={href}
      target={target}
      className={cn(
        menuItemRootVariants({ size }),
        {
          'bg-fill-active hover:bg-fill-active': active,
        },
        className
      )}
      aria-disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Link>
  );
};

interface MenuItemTitleProps {
  title: string;
  size?: MenuItemRootVariantsProps['size'];
  className?: string;
}

const MenuItemTitle: FC<MenuItemTitleProps> = ({
  title,
  size = 'md',
  className,
}) => {
  return (
    <p
      className={cn(
        'text-ellipsis text-primary group-aria-disabled:text-disabled',
        {
          'text-label-sm': size === 'sm',
          'text-label-md': size === 'md',
          'text-label-lg': size === 'lg',
          'text-label-xl': size === 'xl',
        },
        className
      )}
    >
      {title}
    </p>
  );
};

interface MenuItemIconProps {
  icon: ReactNode;
  size?: MenuItemRootVariantsProps['size'];
  className?: string;
}

const MenuItemIcon: FC<MenuItemIconProps> = ({
  icon,
  size = 'md',
  className,
}) => {
  return (
    <div
      className={cn(
        'flex items-center text-tertiary group-aria-disabled:text-disabled',
        {
          'size-3.5': size === 'sm',
          'size-4': size === 'md',
          'size-5': size === 'lg',
          'size-6': size === 'xl',
        },
        className
      )}
    >
      {icon}
    </div>
  );
};

MenuItemRoot.displayName = 'MenuItemRoot';
MenuItemTitle.displayName = 'MenuItemTitle';
MenuItemIcon.displayName = 'MenuItemIcon';

export const MenuItem = {
  Root: MenuItemRoot,
  Title: MenuItemTitle,
  Icon: MenuItemIcon,
};
