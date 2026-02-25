import type { ButtonVariantProps } from '@repo/ui/button';

import type { FC } from 'react';
import type { Counts } from '@/types/chat-history';
import { FeatureList } from '@repo/constants/features';
import { ShuffleIcon } from '@repo/icons/shuffle-icon';
import { ToggleSettingsIcon } from '@repo/icons/toggle-settings';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { buttonVariants } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { FEATURE_TO_COUNT_KEY } from '@/types/chat-history';

const getDisplayCount = (total?: number): string => {
  if (!total) return '0';
  if (total > 99) return '99+';
  return String(total);
};

interface HistorySectionFilterProps {
  selectedFeature: FeatureList | null;
  setSelectedFeature: (feature: FeatureList | null) => void;
  size?: ButtonVariantProps['size'];
  count?: Counts;
  setHistoryFilterOpen: (open: boolean) => void;
  historyFilterOpen: boolean;
}

export const HistorySectionFilter: FC<HistorySectionFilterProps> = ({
  selectedFeature,
  setSelectedFeature,
  size,
  count,
  setHistoryFilterOpen,
  historyFilterOpen,
}) => {
  const historyFeatures = useRemoteConfigStoreContext(
    (state) => state.historyFeatures
  );
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <DropdownMenu
        open={historyFilterOpen}
        onOpenChange={setHistoryFilterOpen}
      >
        <DropdownMenuTrigger
          className={cn(
            'relative size-fit p-0 ring-0',
            buttonVariants({
              variant: 'icon-ghost-secondary',
              size: size ?? 'none',
              shape: 'rect',
              className: cn({
                'size-6 bg-transparent text-tertiary hover:bg-transparent [&>svg]:size-4':
                  !size,
              }),
            })
          )}
        >
          <ToggleSettingsIcon />
          {selectedFeature && (
            <div className="absolute top-1 right-1 z-10 size-1.5 rounded-full bg-fill-brand" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="flex w-[274px] flex-col gap-0.5 rounded-2xl border border-primary bg-surface-variant p-2 shadow-sm"
          side="bottom"
          align="start"
        >
          <p className="p-2 pb-1 text-label-sm font-medium text-tertiary">
            Filter by feature
          </p>
          <DropdownMenuItem
            className={cn(
              'flex w-full items-center justify-between gap-2 p-2',
              {
                'bg-fill-variant-active': selectedFeature === null,
              }
            )}
            onSelect={() => setSelectedFeature(null)}
          >
            <div className="flex items-center gap-2">
              <ShuffleIcon className="size-[18px] text-secondary" />
              <p className="text-label-md font-medium text-primary">All</p>
            </div>
            <p className="text-label-xs text-tertiary">
              {getDisplayCount(count?.total)}
            </p>
          </DropdownMenuItem>
          {Object.values(FeatureList).map((feature) => (
            <DropdownMenuItem
              key={feature}
              className={cn(
                'flex w-full items-center justify-between gap-2 p-2',
                {
                  'bg-fill-variant-active': selectedFeature === feature,
                }
              )}
              onSelect={() => setSelectedFeature(feature)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="[&>svg]:size-[18px] [&>svg]:shrink-0 [&>svg]:text-secondary"
                  // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
                  dangerouslySetInnerHTML={{
                    __html: historyFeatures[feature].icon,
                  }}
                />
                <p className="text-label-md font-medium text-primary">
                  {historyFeatures[feature].label}
                </p>
              </div>
              <p className="text-label-xs text-tertiary">
                {getDisplayCount(count?.[FEATURE_TO_COUNT_KEY[feature]])}
              </p>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
