import type { FC } from 'react';
import type { BenefitsSectionVariantProps } from '../benefits-section.utils';
import type { BenefitItem as BenefitItemType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';

import Image from 'next/image';
import {
  itemContentVariants,
  itemDescriptionVariants,
  itemIconContainerVariants,
  itemTitleVariants,
  itemVariants,
} from '../benefits-section.utils';

interface BenefitItemProps extends BenefitItemType {
  variant?: BenefitsSectionVariantProps['variant'];
}

export const BenefitItem: FC<BenefitItemProps> = ({
  title,
  subtitle,
  icon,
  variant,
}) => {
  return (
    <div className={cn(itemVariants({ variant }))}>
      <div className={cn(itemIconContainerVariants({ variant }))}>
        <div className="relative size-9">
          <Image src={icon.url} alt={title} fill className="object-contain" />
        </div>
      </div>
      <div className={cn(itemContentVariants({ variant }))}>
        <h3 className={cn(itemTitleVariants({ variant }))}>{title}</h3>
        <p className={cn(itemDescriptionVariants({ variant }))}>{subtitle}</p>
      </div>
    </div>
  );
};
