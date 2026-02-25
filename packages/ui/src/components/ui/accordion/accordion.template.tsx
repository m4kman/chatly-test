import { ChevronDownIcon } from '@repo/icons/chevron-down';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '.';

export const AccordionTemplate = () => {
  return (
    <Accordion type="single" collapsible className="w-125">
      <AccordionItem value="item-1">
        <AccordionTrigger>
          Is it accessible?
          <AccordionTriggerIcon>
            <ChevronDownIcon className="size-4 shrink-0 text-primary transition-transform duration-200" />
          </AccordionTriggerIcon>
        </AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          Is it styled?
          <AccordionTriggerIcon>
            <ChevronDownIcon className="size-4 shrink-0 text-primary transition-transform duration-200" />
          </AccordionTriggerIcon>
        </AccordionTrigger>
        <AccordionContent>
          Yes. It comes with default styles that matches the other
          components&apos; aesthetic.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>
          Is it animated?{' '}
          <AccordionTriggerIcon>
            <ChevronDownIcon className="size-4 shrink-0 text-primary transition-transform duration-200" />
          </AccordionTriggerIcon>
        </AccordionTrigger>
        <AccordionContent>
          Yes. It&apos;s animated by default, but you can disable it if you
          prefer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
