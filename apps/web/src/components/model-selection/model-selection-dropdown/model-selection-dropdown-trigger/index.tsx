import type { FC } from 'react';
import type { ModelSelectionDropdownTriggerProps } from './model-selection-dropdown-trigger.types';

import { cn } from '@repo/ui/cn';
import { DropdownMenuIcon, DropdownMenuTrigger } from '@repo/ui/dropdown-menu';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';
import { ModelSelectionVariant } from '../../model-selection.types';

export const ModelSelectionDropdownTrigger: FC<
  ModelSelectionDropdownTriggerProps
> = ({ activeModel, variant, isTopBar }) => {
  return (
    <DropdownMenuTrigger
      className={cn(
        'h-8 max-w-[178px] items-center gap-1.5 rounded-full px-3 py-2 text-primary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill tablet:max-w-full',
        {
          'w-fit max-w-[135px] gap-1 text-label-sm data-[state=open]:bg-transparent data-[state=open]:ring-0 tablet:max-w-full':
            variant === ModelSelectionVariant.SYSTEM_RESPONSE,
          'w-fit gap-1 text-label-sm hover:bg-fill-secondary data-[state=open]:bg-fill-secondary data-[state=open]:ring-0':
            variant === ModelSelectionVariant.PROMPT_BOX,
        }
      )}
      size="sm"
    >
      {'creditCount' in activeModel ? (
        <div
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: activeModel.image }}
          className="flex items-center [&>svg]:size-5 [&>svg]:stroke-[1.2px]"
        />
      ) : (
        <div className="relative size-5 shrink-0 overflow-hidden rounded-full">
          <Image
            src={getCDNUrl(activeModel.image)}
            alt={activeModel.name}
            fill
            className="object-cover"
          />
        </div>
      )}
      <p
        className={cn(
          'overflow-hidden text-label-md overflow-ellipsis whitespace-nowrap text-primary',
          {
            'text-label-sm': variant === ModelSelectionVariant.SYSTEM_RESPONSE,
          }
        )}
      >
        <span className="block tablet:hidden">
          {'provider' in activeModel ? activeModel.provider : activeModel.name}
        </span>
        <span className="hidden tablet:block">{activeModel.name}</span>
      </p>
      <DropdownMenuIcon
        className={cn('size-4 shrink-0 stroke-[0.8px] text-secondary', {
          'stroke-[1.5px]': isTopBar,
        })}
      />
    </DropdownMenuTrigger>
  );
};
