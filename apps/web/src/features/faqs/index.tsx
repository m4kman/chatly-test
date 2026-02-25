'use client';

import type { FC } from 'react';
import { MinusIcon } from '@repo/icons/minus';
import { PlusIcon } from '@repo/icons/plus';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { Streamdown } from 'streamdown';

import { FAQ_MARKDOWN_COMPONENTS } from '@/features/faqs/faqs.utils';

export const FAQs: FC = () => {
  const faqs = useRemoteConfigStoreContext((state) => state.faqs);

  return (
    <Accordion type="single" collapsible className="w-full px-0">
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={`item-${faq.id}`}
          className="group rounded-none border-b border-primary bg-transparent px-0"
        >
          <AccordionTrigger className="justify-between text-left">
            {faq.question}
            <AccordionTriggerIcon>
              <div className="flex size-fit rotate-0 items-center justify-center rounded-full bg-surface-secondary p-2 transition-all duration-200 group-data-[state='open']:rotate-180 laptop:p-3">
                <PlusIcon className="block size-4 shrink-0 text-primary transition-opacity duration-200 group-data-[state='open']:hidden" />
                <MinusIcon className="hidden size-4 shrink-0 text-secondary transition-opacity duration-200 group-data-[state='open']:block" />
              </div>
            </AccordionTriggerIcon>
          </AccordionTrigger>
          <AccordionContent>
            <Streamdown components={FAQ_MARKDOWN_COMPONENTS}>
              {faq.answer}
            </Streamdown>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
