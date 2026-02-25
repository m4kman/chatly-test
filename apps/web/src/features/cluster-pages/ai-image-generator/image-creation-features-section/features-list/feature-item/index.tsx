import type { FC } from 'react';
import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { cn } from '@repo/ui/cn';
import Link from 'next/link';

import { useCallback } from 'react';

interface FeatureItemProps {
  feature: FeaturesSection['features'][number];
  isActive: boolean;
  handleFeatureClick: (featureId: number) => void;
  registerItemRef: (id: number, element: HTMLButtonElement | null) => void;
}

export const FeatureItem: FC<FeatureItemProps> = ({
  feature,
  isActive,
  handleFeatureClick,
  registerItemRef,
}) => {
  const { title, subtitle, buttonText, buttonUrl } = feature;

  const refCallback = useCallback(
    (element: HTMLButtonElement | null) => {
      registerItemRef(feature.id, element);
    },
    [registerItemRef, feature.id]
  );

  return (
    <button
      ref={refCallback}
      type="button"
      onClick={() => handleFeatureClick(feature.id)}
      className={cn(
        'group relative flex max-w-[704px] flex-col items-start gap-3 rounded-[10px] p-[14px] text-start transition-all duration-300 ease-out desktop-sm:max-w-full desktop-sm:gap-4 desktop-sm:px-3 desktop-sm:py-4',
        {
          'border-[0.5px] border-secondary bg-surface-variant drop-shadow-xs':
            isActive,
        }
      )}
    >
      <div className="flex flex-col gap-[6px]">
        <h3
          className={cn(
            'text-label-sm font-medium text-secondary-disabled transition-colors duration-300 ease-out group-hover:text-primary desktop-sm:text-label-lg',
            {
              'text-primary group-hover:text-primary': isActive,
            }
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            'text-label-xs text-secondary-disabled transition-colors duration-300 ease-out group-hover:text-secondary desktop-sm:text-label-sm',
            {
              'text-secondary group-hover:text-secondary': isActive,
            }
          )}
        >
          {subtitle}
        </p>
      </div>

      {buttonText && buttonUrl && (
        <div
          className={cn(
            'max-h-0 w-fit scale-95 overflow-hidden opacity-0 transition-all duration-300 ease-out',
            {
              'max-h-12 scale-100 opacity-100': isActive,
            }
          )}
        >
          <Link
            href={buttonUrl}
            onClick={(e) => e.stopPropagation()}
            className="inline-block rounded-full bg-inverse px-2 py-1.5 text-label-xs font-medium text-inverse desktop-sm:px-[10px] desktop-sm:py-2 desktop-sm:text-label-sm"
          >
            {buttonText}
          </Link>
        </div>
      )}
    </button>
  );
};
