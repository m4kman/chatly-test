import type { FC } from 'react';
import type { FaqSectionVariantProps } from '../faq-section.utils';
import type { FaqSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { Accordion } from '@repo/ui/accordion';

import { cn } from '@repo/ui/cn';
import { accordionVariants } from '../faq-section.utils';

import { FAQItem } from './faq-item';

interface FAQsProps {
  faqs: FaqSection['faqs'];
  variant: FaqSectionVariantProps['variant'];
}

export const FAQs: FC<FAQsProps> = ({ faqs, variant }) => {
  return (
    <Accordion
      type="single"
      collapsible
      className={cn(accordionVariants({ variant }))}
    >
      {faqs.map((faq) => (
        <FAQItem key={faq.id} {...faq} variant={variant} />
      ))}
    </Accordion>
  );
};
