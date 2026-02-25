'use client';

import type { FC } from 'react';
import type { FaqSectionVariantProps } from './faq-section.utils';
import type { FaqSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';
import { Streamdown } from 'streamdown';

import { FAQ_MARKDOWN_COMPONENTS } from '@/features/faqs/faqs.utils';
import {
  headerContainerVariants,
  mainContainerVariants,
  subtitleVariants,
  titleVariants,
} from './faq-section.utils';
import { FAQs } from './faqs';

interface FAQSectionProps extends FaqSection {
  variant?: FaqSectionVariantProps['variant'];
}

export const FAQSection: FC<FAQSectionProps> = ({
  title,
  subtitle,
  faqs,
  variant = 'default',
}) => {
  return (
    <div className={cn(mainContainerVariants({ variant }))}>
      <div className={cn(headerContainerVariants({ variant }))}>
        <h2 className={cn(titleVariants({ variant }))}>{title}</h2>
        <Streamdown
          components={FAQ_MARKDOWN_COMPONENTS}
          className={cn(subtitleVariants({ variant }))}
        >
          {subtitle}
        </Streamdown>
      </div>
      <FAQs faqs={faqs} variant={variant} />
    </div>
  );
};
