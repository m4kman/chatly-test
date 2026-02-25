import type { FC } from 'react';

import type { ModelSelectionItemProps } from '../model-selection-items-list/model-selection-item/model-selection-item.types';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { CreditsBanner } from '@/components/credits-banner';
import { ProBanner } from '@/components/pro-banner';
import { ModelSelectionItemBanner } from './model-selection-item-banner';

export const ModelSelectionItem: FC<ModelSelectionItemProps> = ({
  name,
  model,
  description,
  image,
  modelItemClickHandler,
  isCurrentItem,
  showProBanner,
  isPro,
  bannerText,
  isNew,
  showCreditsBanner,
  creditCount,
  isSvg,
  styleId,
  utmParam,
}) => {
  return (
    <button
      type="button"
      className={cn(
        'group/model-selection-item flex h-auto w-full max-w-full cursor-pointer items-center justify-between overflow-y-visible rounded-2xl bg-inherit p-2 pr-3 hover:bg-fill-variant-hover tablet:overflow-hidden',
        {
          'border border-primary-hover bg-fill-variant-hover': isCurrentItem,
        }
      )}
      onClick={(event) => {
        modelItemClickHandler({ event, isPro, name, model, styleId, utmParam });
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
        <div
          className={cn(
            'rounded-xl border border-primary bg-fill-variant p-2 group-hover/model-selection-item:border-primary-hover group-hover/model-selection-item:bg-fill-variant-hover',
            {
              'border-primary-hover bg-fill-variant-hover': isCurrentItem,
            }
          )}
        >
          {isSvg ? (
            <div
              // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
              dangerouslySetInnerHTML={{ __html: image }}
              className="flex items-center [&>svg]:size-6 [&>svg]:stroke-[1.2px]"
            />
          ) : (
            <div className="relative size-6 shrink-0 overflow-hidden rounded-full">
              <Image
                src={getCDNUrl(image)}
                alt={name}
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start justify-start gap-1 overflow-hidden">
          <div className="flex w-full min-w-0 items-center gap-1 overflow-hidden">
            <div className="flex min-w-0 items-start gap-2 overflow-hidden">
              <span className="text-label-md whitespace-nowrap">{name}</span>
              {isNew && (
                <span className="text-[10px] leading-4 font-medium text-brand">
                  NEW
                </span>
              )}
              {showProBanner && <ProBanner />}
              {showCreditsBanner && <CreditsBanner creditCount={creditCount} />}
            </div>
            {bannerText && <ModelSelectionItemBanner content={bannerText} />}
          </div>
          <span className="line-clamp-1 w-full text-left text-label-sm text-tertiary">
            {description}
          </span>
        </div>
      </div>
    </button>
  );
};
