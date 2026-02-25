'use client';

import type { FC } from 'react';
import type { FaqSectionVariantProps } from '../../faq-section.utils';
import { MinusIcon } from '@repo/icons/minus';
import { PlusIcon } from '@repo/icons/plus';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { cn } from '@repo/ui/cn';

import { Streamdown } from 'streamdown';

import { FAQ_MARKDOWN_COMPONENTS } from '@/features/faqs/faqs.utils';
import {
  accordionContentVariants,
  accordionItemVariants,
  accordionTriggerVariants,
} from '../../faq-section.utils';

interface FAQItemProps {
  question: string;
  answer: string;
  id: number;
  variant: FaqSectionVariantProps['variant'];
}

export const FAQItem: FC<FAQItemProps> = ({
  question,
  answer,
  id,
  variant,
}) => {
  return (
    <AccordionItem
      value={`item-${id}`}
      className={cn(accordionItemVariants({ variant }))}
    >
      <AccordionTrigger className={cn(accordionTriggerVariants({ variant }))}>
        {question}
        <AccordionTriggerIcon>
          <div className="flex size-fit rotate-0 items-center justify-center rounded-full bg-surface-secondary p-2 transition-all duration-200 group-data-[state='open']:rotate-180 laptop:p-3">
            <PlusIcon className="block size-4 shrink-0 text-primary transition-opacity duration-200 group-data-[state='open']:hidden" />
            <MinusIcon className="hidden size-4 shrink-0 text-secondary transition-opacity duration-200 group-data-[state='open']:block" />
          </div>
        </AccordionTriggerIcon>
      </AccordionTrigger>
      <AccordionContent className="p-0">
        <Streamdown
          components={FAQ_MARKDOWN_COMPONENTS}
          className={cn(accordionContentVariants({ variant }))}
        >
          {answer}
        </Streamdown>
      </AccordionContent>
    </AccordionItem>
  );
};
