import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import {
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from '@repo/ui/context-menu';
import { Fragment } from 'react';

import { useTableMenuItems } from './table-menu-items';
import { useTableMenu } from './use-table-menu';

export const TableMenu: FC = () => {
  const { shouldShowMenu, trackActionHandler } = useTableMenu();
  const tableMenuItems = useTableMenuItems();

  if (!shouldShowMenu || !tableMenuItems) return null;

  return (
    <ContextMenuContent className="light flex w-[240px] flex-col items-start justify-center gap-0.5 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
      {tableMenuItems.map((item) => (
        <Fragment key={item.label}>
          {item.subMenu ? (
            <ContextMenuSub>
              <ContextMenuSubTrigger className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-primary hover:bg-fill-secondary-hover">
                <div className="flex items-center justify-start gap-2">
                  <item.icon
                    {...item.iconProps}
                    className={cn('size-4 text-secondary', item.iconClassName)}
                  />
                  {item.label}
                </div>
              </ContextMenuSubTrigger>
              <ContextMenuSubContent className="flex w-[158px] flex-col items-start justify-center gap-0.5 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
                {item.subMenu.map((subItem) => (
                  <ContextMenuItem
                    key={subItem.label}
                    className="flex w-full cursor-pointer items-center justify-start gap-2 rounded-xl px-2 py-1.5 text-primary hover:bg-fill-secondary-hover"
                    onClick={() =>
                      trackActionHandler(
                        `${item.label} ${subItem.label}`,
                        subItem.onClick
                      )
                    }
                  >
                    <subItem.icon
                      {...subItem.iconProps}
                      className={cn(
                        'size-4 text-secondary',
                        subItem.iconClassName
                      )}
                    />
                    {subItem.label}
                  </ContextMenuItem>
                ))}
              </ContextMenuSubContent>
            </ContextMenuSub>
          ) : (
            <ContextMenuItem
              className="flex w-full cursor-pointer items-center justify-start gap-2 rounded-xl px-2 py-1.5 text-primary hover:bg-fill-secondary-hover"
              onClick={() => trackActionHandler(item.label, item.onClick)}
            >
              <item.icon
                {...item.iconProps}
                className={cn('size-4 text-secondary', item.iconClassName)}
              />
              {item.label}
            </ContextMenuItem>
          )}
        </Fragment>
      ))}
    </ContextMenuContent>
  );
};
