import type { FC } from 'react';
import type { BenefitsSectionVariantProps } from './benefits-section.utils';

import type { BenefitsSection as BenefitsSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import { BenefitItem } from './benefit-item';
import {
  headerContainerVariants,
  itemsContainerVariants,
  mainContainerVariants,
  subtitleVariants,
  titleVariants,
} from './benefits-section.utils';

interface BenefitsSectionProps extends BenefitsSectionType {
  variant?: BenefitsSectionVariantProps['variant'];
}
export const BenefitsSection: FC<BenefitsSectionProps> = ({
  title,
  subtitle,
  benefitItems,
  variant,
}) => {
  return (
    <div className={cn(mainContainerVariants({ variant }))}>
      <div className={cn(headerContainerVariants({ variant }))}>
        <h2 className={cn(titleVariants({ variant }))}>{title}</h2>
        <p className={cn(subtitleVariants({ variant }))}>{subtitle}</p>
      </div>
      <div className={cn(itemsContainerVariants({ variant }))}>
        {benefitItems.map((benefitItem) => (
          <BenefitItem
            key={benefitItem.id}
            {...benefitItem}
            variant={variant}
          />
        ))}
      </div>
    </div>
  );
};
