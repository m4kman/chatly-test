import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

interface ItemBadgeProps extends PropsWithClassName {
  icon: string;
  name: string;
}

export const ItemBadge: FC<ItemBadgeProps> = ({ icon, name, className }) => (
  <div className={cn('flex items-center gap-1.5', className)}>
    <Image src={icon} alt={name} width={20} height={20} className="size-7" />
    <span>{name}</span>
  </div>
);
