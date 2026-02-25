import type { FC } from 'react';
import type {MenuItemRootVariantsProps} from './menu-item.utils';

import { StoreIcon } from '@repo/icons/store';
import { MenuItem } from '.';

export interface MenuItemTemplateProps {
  isActive: boolean;
  disabled: boolean;
  size?: MenuItemRootVariantsProps['size'];
}

export const MenuItemTemplate: FC<MenuItemTemplateProps> = ({
  isActive,
  disabled,
  size = 'md',
}) => {
  return (
    <div className="flex w-[500px] flex-col items-center">
      <MenuItem.Root href="/" active={isActive} disabled={disabled} size={size}>
        <MenuItem.Icon icon={<StoreIcon />} size={size} />
        <MenuItem.Title title="Store" size={size} />
      </MenuItem.Root>
    </div>
  );
};
