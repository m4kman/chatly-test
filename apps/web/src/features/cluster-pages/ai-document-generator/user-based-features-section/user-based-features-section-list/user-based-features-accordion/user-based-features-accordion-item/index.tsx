import type { FC } from 'react';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

interface UserBasedFeaturesAccordionItemProps {
  index: number;
  title: string;
  subtitle: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  isActive: boolean;
  progress: number;
}

export const UserBasedFeaturesAccordionItem: FC<
  UserBasedFeaturesAccordionItemProps
> = ({
  index,
  title,
  subtitle,
  ctaButtonText,
  ctaButtonUrl,
  isActive,
  progress,
}) => {
  return (
    <AccordionItem
      value={`item-${index}`}
      className="relative my-0 rounded-none border-b bg-transparent px-0 pb-6"
    >
      <AccordionTrigger className="group justify-between p-0 text-left text-heading-xs font-medium text-primary data-[state='open']:pb-3 tablet:text-heading-sm">
        {title}
        <AccordionTriggerIcon>
          <div className="flex size-fit rotate-0 items-center justify-center rounded-full p-2 transition-all duration-200 group-data-[state='open']:rotate-180">
            <ChevronDownIcon className="block size-5 shrink-0 text-primary transition-opacity duration-200" />
          </div>
        </AccordionTriggerIcon>
      </AccordionTrigger>
      <AccordionContent className="p-0">
        <div className="flex flex-col items-start gap-6">
          <p className="text-label-lg text-secondary">{subtitle}</p>
          <Button variant="secondary" size="lg" shape="pill" asChild>
            <Link href={ctaButtonUrl}>{ctaButtonText}</Link>
          </Button>
        </div>
      </AccordionContent>

      {isActive && (
        <div className="absolute bottom-0 left-0 h-px w-full">
          <div
            className="h-full bg-inverse"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </AccordionItem>
  );
};
