import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

interface SegmentedControlTabProps {
  id: number;
  title: string;
  icon: string;
  active: number;
  setActive: (id: number) => void;
}

export const SegmentedControlTab: FC<SegmentedControlTabProps> = ({
  id,
  title,
  icon,
  active,
  setActive,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(
        'flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-transparent px-2 py-1.5 transition duration-0 tablet:rounded-xl tablet:px-4 tablet:py-2 laptop:px-6 laptop:py-3',
        {
          'bg-surface-elevated': active === id,
        }
      )}
      onClick={() => setActive(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          setActive(id);
        }
      }}
    >
      <div className="relative size-4 overflow-hidden">
        <Image
          src={icon}
          alt={title}
          fill
          className="size-full object-contain"
        />
      </div>
      <p
        className={cn(
          'text-body-xs font-medium text-secondary laptop:text-body-sm',
          {
            'text-primary': active === id,
          }
        )}
      >
        {title}
      </p>
    </div>
  );
};
