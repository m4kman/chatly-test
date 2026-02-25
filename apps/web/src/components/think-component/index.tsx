import type { FC, PropsWithChildren } from 'react';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';

export interface ThinkComponentProps extends PropsWithChildren {
  messageId: string;
  isReasoning: boolean;
  reasoningTime?: number;
}

export const ThinkComponent: FC<ThinkComponentProps> = ({
  children,
  messageId,
  reasoningTime,
  isReasoning,
}) => {
  const accordionValue = `model-reasoning${messageId}`;

  return (
    <Accordion type="single" collapsible className="mb-4">
      <AccordionItem value={accordionValue} className="my-0 bg-inherit p-0">
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <AccordionTrigger className="group/trigger -mt-1 -ml-2 flex max-w-fit items-center justify-start gap-1 rounded-full px-4 py-2 hover:bg-fill-secondary">
            <span
              className={cn('text-markdown-body text-primary', {
                'animate-shimmer bg-clip-text text-transparent': isReasoning,
              })}
            >
              {}
              {isReasoning ? (
                <span>Reasoning</span>
              ) : reasoningTime ? (
                <span>Reasoned for {reasoningTime} seconds</span>
              ) : (
                <span>Show Reasoning</span>
              )}
            </span>
            <AccordionTriggerIcon>
              <ChevronDownIcon className="stroke-[1.2]" />
            </AccordionTriggerIcon>
          </AccordionTrigger>
        </motion.div>

        <AccordionContent className="mt-2 flex gap-4 py-0 text-markdown-body text-secondary">
          <div className="h-auto min-h-full w-0.5 shrink-0 rounded-full bg-fill-secondary" />
          <div>{children}</div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
